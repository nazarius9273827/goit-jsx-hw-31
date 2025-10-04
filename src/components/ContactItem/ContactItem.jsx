import React from 'react';
import { useDispatch } from 'react-redux';
import { removeContact } from '../../redux/contactsActions';
import PropTypes from 'prop-types';
import styles from './ContactItem.module.css';

export default function ContactItem({ contact }) {
  const dispatch = useDispatch();

  return (
    <li className={styles.item}>
      <span>{contact.name}: </span>
      <span>{contact.phone}</span>
      <button
        className={styles.button}
        onClick={() => dispatch(removeContact(contact.id))}
      >
        Видалити
      </button>
    </li>
  );
}

ContactItem.propTypes = {
  contact: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
  }).isRequired,
};
