import contactSchemas from '../validation/contact.js';
import utils from '../utils/index.js';
import { SORT_ORDER } from '../constants/index.js';

const getAllContacts = async ({
  userId,
  page = 1,
  perPage = 10,
  sortOrder = SORT_ORDER.ASC,
  sortBy = '_id',
  filter = {},
}) => {
  const limit = perPage;
  const skip = (page - 1) * perPage;

  const contactsQuery = contactSchemas.Contact.find({ userId });

  if (filter.contactType) {
    contactsQuery.where('contactType').equals(filter.contactType);
  }

  if (typeof filter.isFavourite === 'boolean') {
    contactsQuery.where('isFavourite').equals(filter.isFavourite);
  }

  const [contactsCount, contacts] = await Promise.all([
    contactSchemas.Contact.find().merge(contactsQuery).countDocuments(),
    contactsQuery
      .skip(skip)
      .limit(limit)
      .sort({ [sortBy]: sortOrder })
      .exec(),
  ]);

  const paginationData = utils.calculatePaginationData(
    contactsCount,
    perPage,
    page,
  );

  return { data: contacts, ...paginationData };
};

const getContactById = async (contactId, userId) => {
  const contact = await contactSchemas.Contact.findOne({
    _id: contactId,
    userId,
  });
  return contact;
};

const createContact = async (payload) => {
  const contact = await contactSchemas.Contact.create(payload);
  return contact;
};

const updateContact = async (contactId, userId, payload) => {
  const contact = await contactSchemas.Contact.findOneAndUpdate(
    { _id: contactId, userId },
    payload,
    {
      new: true,
    },
  );
  return contact;
};

const deleteContact = async (contactId, userId) => {
  const contact = await contactSchemas.Contact.findOneAndDelete({
    _id: contactId,
    userId,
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
