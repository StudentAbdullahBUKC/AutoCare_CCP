import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
// Import your local admin background[cite: 1]
import adminBg from '../assets/admin background.jpg';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [services, setServices] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [newService, setNewService] = useState({ name: '', description: '', price: '', duration: '' });
    const [message, setMessage] = useState({ type: '', text: '' });

    const fetchAdminData = async () => {
        try {
            const [servicesRes, appointmentsRes] = await Promise.all([
                axios.get('/services'),
                axios.get('/appointments')
            ]);
            setServices(servicesRes.data);
            setAppointments(appointmentsRes.data);
        } catch (err) {
            console.error('Error fetching admin data');
        }
    };

    useEffect(() => {
        fetchAdminData();
    }, []);

    const handleAddService = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' }); // Clear old message
        try {
            await axios.post('/services', newService);
            setNewService({ name: '', description: '', price: '', duration: '' });
            setMessage({ type: 'success', text: 'Service added successfully!' });
            fetchAdminData();
            setTimeout(() => setMessage({ type: '', text: '' }), 5000); // Clear after 5s
        } catch (err) {
            setMessage({ type: 'error', text: 'Error adding service.' });
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await axios.put(`/appointments/${id}/status`, { status });
            fetchAdminData();
        } catch (err) {
            alert('Error updating appointment status.');
        }
    };

    return (
        <div 
            style={{ 
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${adminBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                minHeight: '100vh',
                padding: '2rem 0'
            }}
        >
            <div className="container">
                <div className="page-header" style={{ background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '12px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '2rem' }}>
                    <h2 className="page-title" style={{ color: '#fff' }}>Admin Dashboard</h2>
                    <p style={{ color: '#cbd5e1' }}>System oversight and service management</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="auth-card" style={{ maxWidth: 'none' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#0f172a' }}>Add New Service</h3>
                        {message.text && (
                            <div className={`alert-message ${message.type}`}>
                                {message.text}
                            </div>
                        )}
                        <form onSubmit={handleAddService}>
                            <div className="form-group">
                                <label className="form-label">Service Name</label>
                                <input type="text" className="form-control" value={newService.name} onChange={e => setNewService({...newService, name: e.target.value})} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea className="form-control" value={newService.description} onChange={e => setNewService({...newService, description: e.target.value})} rows="3" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-group">
                                    <label className="form-label">Price ($)</label>
                                    <input type="number" className="form-control" value={newService.price} onChange={e => setNewService({...newService, price: e.target.value})} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Duration (mins)</label>
                                    <input type="number" className="form-control" value={newService.duration} onChange={e => setNewService({...newService, duration: e.target.value})} required />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-hero-primary" style={{ marginTop: '1rem', width: '100%' }}>Add Service</button>
                        </form>
                    </div>

                    <div className="auth-card" style={{ maxWidth: 'none' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#0f172a' }}>All Appointments</h3>
                        <div style={{ maxHeight: '500px', overflowY: 'auto' }} className="flex flex-col gap-4">
                            {appointments.length === 0 ? (
                                <p style={{ color: '#64748b' }}>No appointments booked yet.</p>
                            ) : (
                                appointments.map(app => (
                                    <div key={app._id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.4)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.3)' }}>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <strong style={{ display: 'block', color: '#1e293b' }}>{app.service?.name}</strong>
                                                <span style={{ fontSize: '0.875rem', color: '#475569' }}>User: {app.user?.name}</span><br />
                                                <span style={{ fontSize: '0.875rem', color: '#64748b' }}>{new Date(app.date).toLocaleDateString()} @ {app.timeSlot}</span>
                                            </div>
                                            <select
                                                className="form-control"
                                                style={{ width: 'auto', fontSize: '0.85rem' }}
                                                value={app.status}
                                                onChange={(e) => handleStatusUpdate(app._id, e.target.value)}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="confirmed">Confirmed</option>
                                                <option value="completed">Completed</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;