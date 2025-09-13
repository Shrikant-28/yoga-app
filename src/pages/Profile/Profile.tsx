import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import React from "react";
import StickyFooter from "../Footer/StickyFooter";

const Profile: React.FC = () => {

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Profile</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent>
            
                <div id="screen-profile" className="screen active">
                    <div className="profile-box">
                        <img src="https://randomuser.me/api/portraits/women/81.jpg" alt="Profile" />
                        <div
                            style={{
                                fontSize: "1.15em",
                                fontWeight: 600,
                                color: "#7c4dff",
                                margin: "4px 0"
                            }}
                        >
                            Priya Sharma
                        </div>
                        <div style={{ color: "#519072" }}>Yoga Enthusiast • Member since 2023</div>
                        <hr
                            style={{
                                margin: "15px 0 11px 0",
                                border: 0,
                                height: 1,
                                background: "#eee"
                            }}
                        />
                        <div style={{ fontSize: "1em", color: "#6d50b4" }}>
                            <div>
                                <b>Email:</b> priya@example.com
                            </div>
                            <div>
                                <b>Subscription:</b> Gold • Active
                            </div>
                        </div>
                    </div>
                </div>
            </IonContent>

            <StickyFooter />
        </IonPage>
    );
};
export default Profile;