import React from 'react';
import ContactForm from './components/ContactForm/ContactForm.jsx';
import ContactList from './components/ContactList/ContactList.jsx';
import Filter from './components/Filter/Filter.jsx';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Книга контактів</h1>
      <ContactForm />
      <h2 className={styles.subtitle}>Контакти</h2>
      <Filter />
      <ContactList />
    </div>
  );
}
