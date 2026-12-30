import React from 'react';
import { Outlet } from 'react-router-dom';
import DashNav from '../Pages/Dashboard/Sidebar/Sidebar';

const DashboardLayout = () => (
    <div className="sh flex min-h-screen flex-wrap bg-white">
        <div className="sd box-border flex-[1_1_264px] border-r border-line bg-white">
            <DashNav></DashNav>
        </div>
        <main className="box-border min-w-0 flex-[999_1_560px] px-[clamp(20px,4vw,56px)] pb-[72px] pt-12">
            <Outlet></Outlet>
        </main>
    </div>
);

export default DashboardLayout;
