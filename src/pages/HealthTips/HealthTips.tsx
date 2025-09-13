import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import React from "react";
import StickyFooter from "../Footer/StickyFooter";

const HealthTips: React.FC = () => {

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Goals</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent>
                <div id="screen-healthtips" className="screen active">
                    <div className="section-title">Today's Yoga & Health Tips</div>
                    <div className="healthtip-card">
                        🧘‍♀️ <b>Stay Hydrated:</b> Drink water 30 mins before and after each session for better flexibility and muscle recovery.
                    </div>
                    <div className="healthtip-card">
                        💤 <b>Rest is Progress:</b> Give your body deep rest after each class to absorb the benefits of yoga.
                    </div>
                    <div className="healthtip-card">
                        🌿 <b>Eat Light:</b> Favour fresh fruits, vegetables, and light meals before your yoga practice.
                    </div>
                </div>
            </IonContent>

            <StickyFooter />
        </IonPage>
    )
};
export default HealthTips;