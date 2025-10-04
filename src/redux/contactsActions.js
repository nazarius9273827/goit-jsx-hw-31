import { createAction, nanoid } from '@reduxjs/toolkit';

export const addContact = createAction('contacts/add', ({ name, phone }) => ({
  payload: {
    id: nanoid(),
    name,
    phone,
  },
}));

export const removeContact = createAction('contacts/remove');