import styles from './HomePage.module.css';
import FeatureItem from '../../components/FeatureItem';

const HomePage = () => {
    return (
        <main className={styles.main}>
           <div className={styles.background}>
            <div className={styles.upperText}>
                <p className={styles.mainText}>No fees.</p>
                 <p className={styles.mainText}>No minimum deposit.</p>
                  <p className={styles.mainText}>High interest rates</p>
                   <p className={styles.subText}>Open a savings account with Argent Bank today!</p>
            </div>
          </div>
          <div className={styles.featureItemContainer}>
            <FeatureItem svg="/public/icon-chat.png" title="You are our #1 priority" text="Need to talk to a representative? You can get in touch through our 24/7 fchat or through a phone call in less than 5 minutes." />
            <FeatureItem svg="/public/icon-money.png" title="More savings means higher rates" text="The more you save with us, the higher your interest rate will be!" />
            <FeatureItem svg="/public/icon-security.png" title="Security you can trust" text="We use top of the line encryption to make sure your data and money is always safe" /> 
          </div>
        </main>
    );
};

export default HomePage;