import React from "react";
import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
} from "@ionic/react";
import StickyFooter from "../Footer/StickyFooter";

const Training: React.FC = () => {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Training</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <div id="screen-training" className="screen active">
                    <div className="section-title">All Trainings & Your Classes</div>
                    <div className="card-list">
                        <div className="card">
                            <img
                                className="icon"
                                src="https://cdn-icons-png.flaticon.com/512/2909/2909776.png"
                                alt="Vinyasa"
                            />
                            <div className="title">Vinyasa Flow</div>
                            <div className="desc">
                                Dynamic flows to increase energy and core strength.
                            </div>
                            <div className="meta">8 Sessions • 45 min each</div>
                        </div>
                        <div className="card">
                            <img
                                className="icon"
                                src="https://cdn-icons-png.flaticon.com/512/4274/4274156.png"
                                alt="Yin Yoga"
                            />
                            <div className="title">Yin Yoga</div>
                            <div className="desc">
                                Deep holding poses for joint relief and harmony.
                            </div>
                            <div className="meta">New batch starts Friday</div>
                        </div>
                        <div className="card">
                            <img
                                className="icon"
                                src="https://cdn-icons-png.flaticon.com/512/4274/4274185.png"
                                alt="Pranayama"
                            />
                            <div className="title">Pranayama Refresh</div>
                            <div className="desc">
                                Learn advanced breathing and mind balancing techniques.
                            </div>
                            <div className="meta">Next session: Sat, 5:00 PM</div>
                        </div>
                    </div>
                </div>
            </IonContent>

            <StickyFooter />
        </IonPage>
    );
};

export default Training;