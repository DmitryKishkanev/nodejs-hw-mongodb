import Contact from '../validation/contact.js';

const getAllContacts = async () => {
  const contacts = await Contact.find();
  return contacts;
};

const getContactById = async (contactId) => {
  const contact = await Contact.findById(contactId);
  return contact;
};

const createContact = async (payload) => {
  const contact = await Contact.create(payload);
  return contact;
};

const updateContact = async (contactId, payload) => {
  const contact = await Contact.findByIdAndUpdate({ _id: contactId }, payload, {
    new: true,
  });
  return contact;
};

const deleteContact = async (contactId) => {
  const contact = await Contact.findOneAndDelete({ _id: contactId });

  return contact;
};

export default {
  getAllContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
};
