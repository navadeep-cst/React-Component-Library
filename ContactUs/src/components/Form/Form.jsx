import React from 'react';
import styles from "./Form.module.css";

const Form = () => {
    return (
        <div className={styles.container}>
            <div className={styles.left}>
                <div className={styles.first_buttons}>
                    <button>VIA SUPPORT CHAT</button>
                    <button>VIA CALL</button>
                </div>
                <div className={styles.second_buttons}>
                    <button>VIA EMAIL FORM</button>
                </div>
                <form>
                    <div className={styles.formGroup}>
                        <label htmlFor="fname">Name</label>
                        <input type="text" id="fname" name="fname" />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="email">E-mail</label>
                        <input type="email" id="email" name="email" />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="text">TEXT</label>
                        <input type="text" id="text" name="text" />
                    </div>
                    <div className={styles.submit}>
                        <button type="submit">SUBMIT</button>
                    </div>
                </form>
            </div>
            <div className={styles.right}>
                <img src='./gal.svg' alt='gal' />
            </div>
        </div>
    );
}

export default Form;
