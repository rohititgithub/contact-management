import { useState, useEffect } from "react";
import "./App.css";

function App() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });
    const [contacts, setContacts] = useState([]);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Simple validation
        if (!form.name || !form.email || !form.message) {
            alert("Required fields missing");
            return;
        }

        await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        setForm({ name: "", email: "", phone: "", message: "" });
        loadContacts();
    };

    const loadContacts = async () => {
        const res = await fetch("http://localhost:5000/api/contact");
        const data = await res.json();
        setContacts(data);
    };

    useEffect(() => {
        loadContacts();
    }, []);

    return (
        <div className="container">
            <h2>Contact Form</h2>

            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
                <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
                <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
                <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} />
                <button type="submit">Submit</button>
            </form>

            <h3>Submitted Contacts</h3>
            <ul>
                {contacts.map((c, i) => (
                    <li key={i}>
                        {c.name} - {c.email}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
