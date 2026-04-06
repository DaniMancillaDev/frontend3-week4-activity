import { useEffect, useState } from 'react';
import { getRandomUser } from '../services/randomUserService';

const Persona = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadUser = async () => {
        setLoading(true);
        try {
            const data = await getRandomUser();
            setUser(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUser();
    }, []);

    if (loading) return <div>Cargando...</div>;
    if (!user) return null;

    return (
        <div style={{ textAlign: 'center' }}>
            <h1>Datos del Perfil</h1>
            <div className="profile-card">
                <img className="profile-pic" src={user.picture.large} alt="Profile" />
                <div className="profile-data">
                    <h2 style={{ marginBottom: '10px' }}>{user.name.first} {user.name.last}</h2>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>País:</strong> {user.location.country}</p>
                    <p><strong>Fecha Nac:</strong> {new Date(user.dob.date).toLocaleDateString()}</p>
                    <p><strong>Ciudad:</strong> {user.location.city}</p>
                    <p><strong>Celular:</strong> {user.cell}</p>
                </div>
            </div>
            <button 
                onClick={loadUser} 
                style={{ 
                    marginTop: '20px', 
                    padding: '10px 20px', 
                    cursor: 'pointer',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
                }}
            >
                Cargar otro usuario
            </button>
        </div>
    );
};

export default Persona;
