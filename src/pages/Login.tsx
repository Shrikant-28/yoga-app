import {
    IonPage,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonIcon,
    IonLoading,
    IonToast,
    IonGrid,
    IonRow,
    IonCol,
    IonInputPasswordToggle,
    IonInputOtp
} from '@ionic/react';
import { personCircleOutline, lockClosedOutline, logInOutline, mailOutline } from 'ionicons/icons';
import './Login.css';

import React, { useState } from 'react';
import { useIonRouter } from '@ionic/react';



const Login: React.FC = () => {

    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [showToast, setShowToast] = useState<boolean>(false);
    const [toastMessage, setToastMessage] = useState<string>('');

    const router = useIonRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setToastMessage('');

        // Simulate an API call
        try {
            if (email === 'admin@gmail.com' && password === 'admin') {
                await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
                setToastMessage('Login successful! Welcome.');

                setTimeout(() => {
                    router.push('/dashboard', 'forward', 'replace');
                }, 800);

            } else {
                await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
                setToastMessage('Invalid credentials. Please try again.');
            }
        } catch (error) {
            setToastMessage('An error occurred. Please try again later.');
        } finally {
            setLoading(false);
            setShowToast(true);
        }
    };

    return (
        <IonPage>
            <IonContent fullscreen className="ion-padding login-page-background">
                <IonGrid className="login-grid">
                    <IonRow className="ion-justify-content-center ion-align-items-center"
                        style={{ height: '100%' }}>
                         <IonCol size="12" size-md="6" size-lg="4">
                            <IonCard className="login-card">
                                <IonCardHeader className="login-card-header">
                                    <IonCardTitle className="login-card-title">
                                        Welcome Back!
                                    </IonCardTitle>
                                    <p className="login-card-subtitle">Sign in to continue</p>
                                </IonCardHeader>

                                <IonCardContent className="login-card-content">
                                    <form onSubmit={handleLogin} autoComplete='off'>

                                        <IonInput
                                            type="email"
                                            value={email}
                                            onIonChange={(e) => setEmail(e.detail.value!)}
                                            required
                                            placeholder='Email'
                                        >
                                            <IonIcon className='iconMail' icon={mailOutline} slot="end" />
                                        </IonInput>
                                        

                                        <IonInput
                                            type="password"
                                            value={password}
                                            onIonChange={(e) => setPassword(e.detail.value!)}
                                            required
                                            placeholder='Password'
                                            
                                        ><IonInputPasswordToggle slot="end" /></IonInput>

                                        


                                        <IonButton
                                            expand="block"
                                            type="submit"
                                            className="login-button"
                                            disabled={loading}
                                        >
                                            <IonIcon icon={logInOutline} slot="start" />
                                            {loading ? 'Logging In...' : 'Login'}
                                        </IonButton>

                                    </form>
                                </IonCardContent>
                            </IonCard>
                        </IonCol>
                    </IonRow>
                </IonGrid>

                <IonLoading
                    isOpen={loading}
                    message={'Please wait...'}
                    duration={0} // Indefinite loading
                />

                <IonToast
                    isOpen={showToast}
                    onDidDismiss={() => setShowToast(false)}
                    message={toastMessage}
                    duration={3000}
                    position="bottom"
                    color={toastMessage.includes('successful') ? 'success' : 'danger'}
                />
            </IonContent>
        </IonPage>
    );
}

export default Login;
