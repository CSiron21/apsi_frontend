import React, {useEffect, useState} from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from './SupabaseClient';

export default function ProtectedRoute({ children }) {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function getSession() {
            const {data: { session }} = await supabase.auth.getSession();
            setUser(session?.user ?? null);
            setLoading(false);
        }

        getSession();
    }, []);

    if (loading) {
        return (
        <div>
            <img
                src="/flexfit_loading.gif"
                alt="Loading..."
                style={{ width: '120px', height: '120px' }}
            />
        </div>
        );
    }

    if (!user) {
        return <Navigate to="/" replace />;
    }

    return children
}