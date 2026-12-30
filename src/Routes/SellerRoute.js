import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import BigLoading from '../Components/Loading/BigLoading';
import { AuthContext } from '../Contexts/AuthProvider';

// The server checks the role again on every request; this only decides what to show.
const SellerRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading) {
        return <BigLoading></BigLoading>
    }
    if (user?.role === 'Seller') {
        return children;
    }
    return <Navigate to="/login" state={{ from: location }} replace></Navigate>;
};

export default SellerRoute;
