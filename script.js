// Movie Search Functionality
document.getElementById('search-btn').addEventListener('click', searchMovies);
document.getElementById('search-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        searchMovies();
    }
});

async function searchMovies() {
    const searchInput = document.getElementById('search-input').value.trim();
    const resultsContainer = document.getElementById('results-container');
    const loading = document.getElementById('loading');

    if (!searchInput) {
        alert('Please enter a movie title');
        return;
    }

    // Show loading indicator
    loading.style.display = 'block';
    resultsContainer.innerHTML = '';

    try {
        // Using a movie API (OMDb API) - Note: In a real app, you'd use your own API key
        // This is a demo using sample data since we can't make actual API calls here
        const movies = getSampleMovies(searchInput);

        // Hide loading indicator
        loading.style.display = 'none';

        if (movies.length === 0) {
            resultsContainer.innerHTML = '<div class="no-results">No movies found. Try a different search term.</div>';
            return;
        }

        // Display movies
        movies.forEach(movie => {
            const movieCard = document.createElement('div');
            movieCard.className = 'movie-card';

            movieCard.innerHTML = `
                <img src="${movie.Poster}" alt="${movie.Title}" class="movie-poster" onerror="this.src='https://via.placeholder.com/300x450/333/fff?text=No+Image'">
                <div class="movie-info">
                    <h3 class="movie-title">${movie.Title}</h3>
                    <p class="movie-year">${movie.Year}</p>
                </div>
            `;

            resultsContainer.appendChild(movieCard);
        });
    } catch (error) {
        console.error('Error fetching movies:', error);
        loading.style.display = 'none';
        resultsContainer.innerHTML = '<div class="no-results">An error occurred while searching. Please try again.</div>';
    }
}

// Sample data function (in a real app, this would be an API call)
function getSampleMovies(query) {
    // Sample movie data
    const sampleMovies = [
        {
            Title: "The Matrix",
            Year: "1999",
            Poster: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
        },
        {
            Title: "Inception",
            Year: "2010",
            Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg"
        },
        {
            Title: "Interstellar",
            Year: "2014",
            Poster: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
        },
        {
            Title: "The Dark Knight",
            Year: "2008",
            Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg"
        }
    ];

    // Filter based on query (case insensitive)
    return sampleMovies.filter(movie =>
        movie.Title.toLowerCase().includes(query.toLowerCase())
    );
}

// Admin Dashboard Functionality
document.getElementById('admin-form').addEventListener('submit', function (e) {
    e.preventDefault();
    addMovie();
});

// In a real application, this would interact with a backend API
// For this demo, we'll use localStorage to simulate data persistence
let moviesData = JSON.parse(localStorage.getItem('moviesData')) || [];

function addMovie() {
    const title = document.getElementById('movie-title').value;
    const year = document.getElementById('movie-year').value;
    const genre = document.getElementById('movie-genre').value;
    const rating = document.getElementById('movie-rating').value;
    const description = document.getElementById('movie-description').value;

    const newMovie = {
        id: Date.now(), // Simple ID generation
        title,
        year,
        genre,
        rating,
        description
    };

    moviesData.push(newMovie);
    localStorage.setItem('moviesData', JSON.stringify(moviesData));

    // Update the table
    updateTable();

    // Reset form
    document.getElementById('admin-form').reset();

    // Show success message
    alert('Movie added successfully!');
}

function updateTable() {
    const tableBody = document.getElementById('table-body');
    tableBody.innerHTML = '';

    if (moviesData.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No movies added yet</td></tr>';
        return;
    }

    moviesData.forEach(movie => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${movie.title}</td>
            <td>${movie.year}</td>
            <td>${movie.genre}</td>
            <td>${movie.rating}/10</td>
            <td>
                <button class="action-btn edit-btn" onclick="editMovie(${movie.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="action-btn delete-btn" onclick="deleteMovie(${movie.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function deleteMovie(id) {
    if (confirm('Are you sure you want to delete this movie?')) {
        moviesData = moviesData.filter(movie => movie.id !== id);
        localStorage.setItem('moviesData', JSON.stringify(moviesData));
        updateTable();
    }
}

function editMovie(id) {
    const movie = moviesData.find(movie => movie.id === id);

    if (movie) {
        document.getElementById('movie-title').value = movie.title;
        document.getElementById('movie-year').value = movie.year;
        document.getElementById('movie-genre').value = movie.genre;
        document.getElementById('movie-rating').value = movie.rating;
        document.getElementById('movie-description').value = movie.description;

        // Remove the movie from the list (we'll add the updated version)
        moviesData = moviesData.filter(m => m.id !== id);
        localStorage.setItem('moviesData', JSON.stringify(moviesData));
        updateTable();
    }
}

// Initialize the table on page load
document.addEventListener('DOMContentLoaded', function () {
    updateTable();

    // Add some sample data if empty
    if (moviesData.length === 0) {
        moviesData = [
            {
                id: 1,
                title: "The Shawshank Redemption",
                year: "1994",
                genre: "Drama",
                rating: "9.3",
                description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
            },
            {
                id: 2,
                title: "The Godfather",
                year: "1972",
                genre: "Crime",
                rating: "9.2",
                description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."
            }
        ];
        localStorage.setItem('moviesData', JSON.stringify(moviesData));
        updateTable();
    }
});