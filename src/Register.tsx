import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


const Register: React.FC = () => {
    const [form, setForm] = useState({ nom: "", prenom: "", telephone: "", email: "", password: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });
        const data = await res.json();
        if(res.ok){
           window.location.href = '/login';
        }
        console.log(data);
    };

    return (
        <div className="container-fluid login-container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh', background: '#f4fdf7' }}>
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-10 col-xl-8">
                    <div className="card p-4" style={{ borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
                        <div className="row g-0">

                            {/* Illustration */}
                            <div className="col-md-5 d-none d-md-flex align-items-center">
                                <img
                                    src="https://i.pinimg.com/736x/99/9f/66/999f66eae834c961cd9bc599d82be28a.jpg"
                                    alt="Illustration"
                                    className="img-fluid"
                                />
                            </div>

                            {/* Formulaire */}
                            <div className="col-md-7">
                                <div className="card-body">
                                    <h3 className="text-center mb-4" style={{ color: '#198754' }}>Register</h3>
                                    {/* {errorMessage && <div className="text-center mb-3" style={{ color: 'red', fontSize: '0.9rem' }}>{errorMessage}</div>} */}

                                    <form onSubmit={handleRegister}>
                                        <div className="mb-3">
                                            <label htmlFor="nom" className="form-label" style={{ color: '#198754', fontWeight: 500 }}>Nom*</label>
                                                <input name="nom" placeholder="nom" className="form-control" onChange={handleChange} />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="prenom" className="form-label" style={{ color: '#198754', fontWeight: 500 }}>prenom*</label>
                                            <input name="prenom" className="form-control" placeholder="prenom" onChange={handleChange} />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="telephone" className="form-label" style={{ color: '#198754', fontWeight: 500 }}> telephone*</label>
                                            <input name="telephone" className="form-control" placeholder="telephone" onChange={handleChange} />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="email" className="form-label" style={{ color: '#198754', fontWeight: 500 }}> email*</label>
                                            <input name="email" className="form-control" placeholder="email" onChange={handleChange} />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="password" className="form-label" style={{ color: '#198754', fontWeight: 500 }}> password*</label>
                                            <input name="password"  type="password" className="form-control" placeholder="password" onChange={handleChange} />
                                        </div>
                                        <button type="submit" className="btn btn-success w-100" style={{ backgroundColor: '#198754', borderColor: '#198754' }}>Register</button>
                                    </form>
                                </div>
                            </div>
                        </div> {/* row */}
                    </div> {/* card */}
                </div>
            </div>
        </div>
    );
};
export default Register;
