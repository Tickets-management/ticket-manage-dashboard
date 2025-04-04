import { Edit, SimpleForm, NumberInput, BooleanInput, SaveButton, Toolbar } from "react-admin";
import { useNotify } from 'react-admin';
import { ticketDataProvider } from "../../provider/ticket-data-provider";

export const TicketEdit = (props: TicketEditProps) => {
  const notify = useNotify();

  const handleToggleAvailability = async (id: number, isActive: boolean) => {
    try {
      // Créer l'objet previousData pour le paramètre
      const previousData = { ...props.record, isActive: !isActive };

      // Appel de ticketDataProvider.toggleAvailability avec previousData
      await ticketDataProvider.toggleAvailability({ id, data: { isActive }, previousData });
      
      // Notification après la mise à jour réussie
      notify({ message: 'La disponibilité a été mise à jour avec succès', type: 'info' });
    } catch (error) {
      // Notification en cas d'erreur
      notify({ message: 'Erreur lors de la mise à jour de la disponibilité', type: 'warning' });
    }
  };

  return (
    <Edit {...props}>
      <SimpleForm>
        <NumberInput source="price" label="Prix (€)" />
        <NumberInput source="availableQuantity" label="Disponibilité" />
        <NumberInput source="maxPerUser" label="Limite d'Achat" />
        
        <BooleanInput
          source="isActive"
          label="Actif ?"
          onChange={(e) => handleToggleAvailability(props.id, e.target.checked)}
        />
      </SimpleForm>
    </Edit>
  );
};
