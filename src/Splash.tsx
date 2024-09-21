import { coin } from './images';

const Splash = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center text-white" 
         style={{ background: 'linear-gradient(to top, black, #C74AFF)' }}>
      <img src={coin} width={180} height={180} className='mb-4' />

      <h1 className="text-center">
        <span className="arcade-font ml-2 text-xl">{'$CODR'}</span>
        <span className="text-3xl font-bold lato-semibold"> is coming soon</span>
      </h1>
    </div>
  );
};

export default Splash;
