import { useEffect, useState } from 'react';
import { http } from '../../api/http';
import type { EventStatus } from '../../provider/event-data-provider';
import type { ReservationStatus } from '../../provider/reservation-data-provider';

interface EventSummary {
  eventId: number;
  title: string;
  date: string;
  time: string;
  location: string;
  status: EventStatus;
}

interface GroupedTickets {
  eventId: number;
  title: string;
  tickets: { ticketId: number; availableQuantity: number }[];
}

interface Reservation {
  reservationDate: string;
  ticketQuantity: number;
  status: ReservationStatus;
  ticket?: { price?: number } | null;
}

interface Page<T> {
  content: T[];
}

export interface DashboardStats {
  events: number;
  publishedEvents: number;
  tickets: number;
  remainingSeats: number;
  reservations: number;
  pendingReservations: number;
  users: number;
  /** Montant des réservations en attente ou validées, en ariary */
  bookedAmount: number;
  /** Réservations non annulées, pour la courbe d'évolution (date locale AAAA-MM-JJ) */
  bookings: { day: string; amount: number; seats: number }[];
  reservationsByStatus: { status: ReservationStatus; value: number }[];
  upcomingEvents: EventSummary[];
}

/** Ordre naturel des statuts de réservation (du plus récent au plus ancien dans le cycle de vie) */
const RESERVATION_STATUSES: ReservationStatus[] = ['Pending', 'Validated', 'Rejected', 'Archived'];
const ACTIVE: ReservationStatus[] = ['Pending', 'Validated'];

/** Date locale au format AAAA-MM-JJ (le fuseau du navigateur, pas UTC) */
export const localDay = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const count = (path: string) => http.get<number>(path).then((response) => response.data);

async function loadStats(): Promise<DashboardStats> {
  const [events, tickets, reservationsCount, users, eventPage, grouped, reservationPage] = await Promise.all([
    count('/events/admin/count/events'),
    count('/tickets/admin/count/tickets'),
    count('/reservation/admin/count/reservations'),
    count('/users/admin/count/users'),
    http.get<Page<EventSummary>>('/events/all/page', { params: { page: 0, size: 200, sortBy: 'date', direction: 'asc' } }),
    http.get<GroupedTickets[]>('/tickets/events/grouped', { params: { size: 200 } }),
    http.get<Page<Reservation>>('/reservation/reservations', { params: { page: 0, size: 1000 } }),
  ]);

  const allEvents = eventPage.data.content;
  const reservations = reservationPage.data.content;
  const today = new Date().toISOString().slice(0, 10);

  const remainingByEvent = grouped.data
    .map((event) => ({
      name: event.title,
      value: event.tickets.reduce((sum, ticket) => sum + ticket.availableQuantity, 0),
    }))
    .filter((event) => event.value > 0)
    .sort((a, b) => b.value - a.value);

  return {
    events,
    publishedEvents: allEvents.filter((event) => event.status === 'Published').length,
    tickets,
    remainingSeats: remainingByEvent.reduce((sum, event) => sum + event.value, 0),
    reservations: reservationsCount,
    pendingReservations: reservations.filter((reservation) => reservation.status === 'Pending').length,
    users,
    bookedAmount: reservations
      .filter((reservation) => ACTIVE.includes(reservation.status))
      .reduce((sum, reservation) => sum + reservation.ticketQuantity * (reservation.ticket?.price ?? 0), 0),
    bookings: reservations
      .filter((reservation) => reservation.status !== 'Rejected')
      .map((reservation) => ({
        day: localDay(new Date(reservation.reservationDate)),
        amount: reservation.ticketQuantity * (reservation.ticket?.price ?? 0),
        seats: reservation.ticketQuantity,
      })),
    reservationsByStatus: RESERVATION_STATUSES.map((status) => ({
      status,
      value: reservations.filter((reservation) => reservation.status === status).length,
    })),
    upcomingEvents: allEvents
      .filter((event) => event.status === 'Published' && event.date >= today)
      .slice(0, 5),
  };
}

/** Indicateurs du tableau de bord, chargés en parallèle depuis l'API */
export const useDashboardStats = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadStats()
      .then((result) => !cancelled && setStats(result))
      .catch((err: Error) => !cancelled && setError(err));
    return () => {
      cancelled = true;
    };
  }, []);

  return { stats, error, loading: !stats && !error };
};
