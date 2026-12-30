import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../Contexts/AuthProvider';
import { dashboardHome } from '../Shared/Header/Header';

// /dashboard sends each role to its first page.
const DashboardIndex = () => {
    const { user } = useContext(AuthContext);
    return <Navigate to={dashboardHome[user?.role] || '/'} replace></Navigate>;
};

export default DashboardIndex;
