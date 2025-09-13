import { IonContent, IonFooter, IonHeader, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import React from "react";
import StickyFooter from "../Footer/StickyFooter";

const Goals: React.FC = () => {

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Goals</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent>
                <div id="screen-goals" className="screen active">
                    <div className="section-title">Your Wellness Goals</div>
                    <ul className="goals-list">
                        <li>Practice yoga 4 times a week</li>
                        <li>Master full lotus posture</li>
                        <li>Meditate for 10 mins daily</li>
                        <li>Attend live Pranayama sessions</li>
                        <li>Maintain healthy eating for 30 days</li>
                    </ul>
                </div>
            </IonContent>

            <StickyFooter />
        </IonPage>
    );
};

export default Goals;