import contactSchemas from '../validation/contact.js';

const getAllContacts = async () => {
  const contacts = await contactSchemas.Contact.find();
  return contacts;
};

const getContactById = async (contactId) => {
  const contact = await contactSchemas.Contact.findById(contactId);
  return contact;
};

const createContact = async (payload) => {
  const contact = await contactSchemas.Contact.create(payload);
  return contact;
};

const updateContact = async (contactId, payload) => {
  const contact = await contactSchemas.Contact.findByIdAndUpdate(
    { _id: contactId },
    payload,
    {
      new: true,
    },
  );
  return contact;
};

const deleteContact = async (contactId) => {
  const contact = await contactSchemas.Contact.findOneAndDelete({
    _id: contactId,
  });

  return contact;
};

export default {
  getAllContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
};
