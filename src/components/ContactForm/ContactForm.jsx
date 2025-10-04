import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/contactsActions';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const contacts = useSelector(state => state.contacts);
  const dispatch = useDispatch();

  const handleSubmit = e => {
    e.preventDefault();
    const normalized = name.trim().toLowerCase();
    const duplicate = contacts.find(c => c.name.toLowerCase() === normalized);
    if (duplicate) {
      alert(`${name} вже є у списку`);
      return;
    }
    dispatch(addContact({ name: name.trim(), phone: phone.trim() }));
    setName('');
    setPhone('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label}>
        Ім’я
        <input
          className={styles.input}
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </label>
      <label className={styles.label}>
        Телефон
        <input
          className={styles.input}
          value={phone}
          onChange={e => setPhone(e.target.value)}
          required
        />
      </label>
      <button className={styles.button} type="submit">
        Додати
      </button>
    </form>
  );
}
