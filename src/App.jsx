import { useEffect } from 'react';

function App() {
  const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.nydatai.kilimoafya';

  useEffect(() => {
    // Instantly redirect the user to the Play Store
    window.location.replace(playStoreUrl);
  }, []);

  // This content will be visible for a split second before the redirect
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">KILIMO AFYA</h1>
        <p className="text-lg text-gray-300 mb-4">Your AI Farming Expert</p>
        <p>Redirecting you to the Google Play Store...</p>
        <a href={playStoreUrl} className="text-blue-400 hover:underline mt-4 inline-block">
          Click here if you are not redirected
        </a>
      </div>
    </div>
  );
}

export default App;
