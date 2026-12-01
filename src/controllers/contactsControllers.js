import services from '../services/contacts.js';

const getAllContacts = async (req, res) => {
  const contacts = await services.getAllContacts();

  res.json({
    status: 200,
    message: 'Successfully found contacts!',
    data: contacts,
  });
};

const getOneContact = async (req, res) => {
  const { id } = req.params;
  const contact = await services.getContactById(id);

  if (!contact) {
    res.status(404).json({
      message: 'Contact not found',
    });
    return;
  }

  res.json({
    status: 200,
    message: `Successfully found contact with id ${id}!`,
    data: contact,
  });
};

export default { getAllContacts, getOneContact };
