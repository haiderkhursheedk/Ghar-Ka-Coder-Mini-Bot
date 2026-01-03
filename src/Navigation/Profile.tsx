import HyperText from "../components/hyper-text";

const Profile = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center text-white" 
         style={{ background: '#000000'}}>
          <HyperText className="text-4xl font-bold text-black dark:text-white arcade-font ml-2 text-center"text="$CODR"/>
      <span className="text-2xl font-bold lato-semibold mt-2  ml-4">Airdrop is coming soon</span>
    </div>
  );
};

export default Profile;