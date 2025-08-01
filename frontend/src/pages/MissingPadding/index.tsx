const MissingPage = () => {
    return (
        <div className="h-screen w-full flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-5xl font-bold text-white mb-4">404 – Page Not Found</h1>
            <p className="text-gray-400 mb-8">Sorry, the page you're looking for doesn't exist.</p>
            <button
                onClick={() => window.history.back()}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
                Go Back
            </button>
        </div>
    );
};

export default MissingPage;
