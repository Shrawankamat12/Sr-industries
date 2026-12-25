# Admin setup (Hinglish)

1. console.firebase.google.com par project banayein (free Spark plan).
2. Authentication > Email/Password on karein, Users me apna admin user add karein, uska UID copy karein.
3. Firestore Database banayein. Rules tab me `firestore.rules` paste karke Publish karein.
4. Firestore me collection `admins` banayein; document ID = aapka UID (koi bhi ek field).
5. Project settings > Web app: values `admin/config.js` me bharein.
6. Ye sab files GitHub repo me daalein, pehle alag branch me, aur Netlify Deploy Preview check karein.
   Preview par login ke liye Firebase > Authentication > Authorized domains me preview domain jodein.
7. /admin/ kholein > Login > Dashboard > "Import current website products".
8. Netlify > Build hooks me ek hook banayein. Admin me "Publish website" dabakar uska URL ek baar paste karein.
   Changes "Publish website" ke baad hi live hote hain. Problem ho to Netlify > Deploys se purana deploy restore karein.
