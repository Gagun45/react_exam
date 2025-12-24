export const HomePage = () => {
    return (
        <section className="px-6 py-12 bg-white min-h-screen flex flex-col items-center">
            <h1>Welcome to Movie Explorer</h1>

            <p className="max-w-xl text-center mb-4 text-gray-700 text-lg">
                Browse and discover movies in two ways:
            </p>

            <ul className="list-disc list-inside mb-6 text-center text-gray-800 space-y-2">
                <li>
                    <strong>Filter by genres:</strong> Click the <span className="font-semibold text-sky-600">Genres</span> link in the header to explore movies by genres.
                </li>
                <li>
                    <strong>Search by title:</strong> Use the <span className="font-semibold text-sky-600">search input</span> in the header to find movies by typing part of their title.
                </li>
            </ul>
        </section>

    );
};