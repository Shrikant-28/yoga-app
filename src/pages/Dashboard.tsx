import '../theme/Dashboard.css';
import React from 'react';
import StickyFooter from './Footer/StickyFooter';

const Dashboard: React.FC = () => {

	return (
		<>
			{/* HEADER used only on Home */}
			<div className="dashboard-header">
				<img
					className="avatar"
					src="https://randomuser.me/api/portraits/women/81.jpg"
					alt="User"
				/>
				<h2>Namaste, Priya!</h2>
				<p>Welcome to your yoga journey 🌱</p>
			</div>

			<div id="screen-home" className="screen active">
				<div className="section-title">Upcoming Yoga Courses</div>
				<div className="card-list">
					<div className="card">
						<img className="icon" src="https://cdn-icons-png.flaticon.com/512/4274/4274185.png" alt="Pranayama" />
						<div className="title">Pranayama & Meditation</div>
						<div className="desc">Start each morning with guided breathwork and calmness.</div>
						<div className="meta">Monday, 7:00 AM • Live Online</div>
					</div>
					<div className="card">
						<img className="icon" src="https://cdn-icons-png.flaticon.com/512/2909/2909769.png" alt="Hatha" />
						<div className="title">Beginner Hatha Yoga</div>
						<div className="desc">Gentle stretches and asanas for flexibility & joint health.</div>
						<div className="meta">Tue, 6:30 PM • Studio</div>
					</div>
					<div className="card">
						<img className="icon" src="https://cdn-icons-png.flaticon.com/512/4274/4274156.png" alt="Yin Yoga" />
						<div className="title">Evening Yin Yoga</div>
						<div className="desc">Soothing stretches for unwinding each evening.</div>
						<div className="meta">Thu, 8:30 PM • Live Online</div>
					</div>
				</div>
			</div>

			<StickyFooter />
		</>
	);
};

export default Dashboard;
