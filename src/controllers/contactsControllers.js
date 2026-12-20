import createHttpError from 'http-errors';
import services from '../services/contacts.js';
import utils from '../utils/index.js';

const getAllContactsCtrl = async (req, res) => {
  const { page, perPage } = utils.parsePaginationParams(req.query);
  const { sortBy, sortOrder } = utils.parseSortParams(req.query);
  const filter = utils.parseFilterParams(req.query);

  const contacts = await services.getAllContacts({
    page,
    perPage,
    sortBy,
    sortOrder,
    filter,
    userId: req.user._id,
  });

  res.json({
    status: 200,
    message: 'Successfully found contacts!',
    data: contacts,
  });
};

const getOneContactCtrl = async (req, res) => {
  const { id } = req.params;
  const contact = await services.getContactById(id, req.user._id);

  if (!contact) {
    throw createHttpError(404, 'Contact not found');
  }

  res.json({
    status: 200,
    message: `Successfully found contact with id ${id}!`,
    data: contact,
  });
};

const createContactCtrl = async (req, res) => {
  const contact = await services.createContact({
    ...req.body,
    userId: req.user._id,
  });

  res.status(201).json({
    status: 201,
    message: 'Successfully created a contact!',
    data: contact,
  });
};

const updateContactCtrl = async (req, res, next) => {
  const { id } = req.params;
  const contact = await services.updateContact(id, req.user._id, req.body);

  if (!contact) {
    return next(createHttpError(404, 'Contact not found'));
  }

  res.status(200).json({
    status: 200,
    message: 'Successfully patched a contact!',
    data: contact,
  });
};

const deleteContactCtrl = async (req, res, next) => {
  const { id } = req.params;
  const contact = await services.deleteContact(id, req.user._id);

  if (!contact) {
    throw createHttpError(404, 'Contact not found');
  }

  res.status(204).send();
};

export default {
  getAllContactsCtrl,
  getOneContactCtrl,
  createContactCtrl,
  updateContactCtrl,
  deleteContactCtrl,
};
