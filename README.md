# Random Fox Generator 🦊

A beautiful, interactive web application that displays random fox images from the [randomfox.ca](https://randomfox.ca) API. Features include dark/light theme toggle, favorites management, image downloads, and view counter tracking.

## Features

- 🦊 **Random Fox Images**: Get adorable random fox images with a single click
- 🌓 **Dark/Light Theme**: Toggle between light and dark modes with persistent theme preference
- ❤️ **Favorites System**: Save your favorite fox images and view them in a dedicated modal
- 📥 **Download Images**: Download any fox image you like
- 📊 **View Counter**: Track how many foxes you've viewed (stored locally)
- 💫 **Smooth Animations**: Beautiful loading states with skeleton loaders and fade-in effects
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 💾 **Local Storage**: All preferences and favorites are saved locally in your browser

## Getting Started

### Prerequisites

No dependencies required! This is a pure HTML, CSS, and JavaScript application that runs directly in your browser.

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! The app will automatically load a random fox on page load

### Usage

1. **Get a Random Fox**: Click the "Get Fox" button to fetch a new random fox image
2. **Save to Favorites**: Click the heart icon (❤️) on any fox image to add it to your favorites
3. **View Favorites**: Click "View Favorites" to see all your saved fox images in a modal
4. **Download Image**: Click "Download Image" to save the current fox image to your device
5. **Toggle Theme**: Click the moon/sun icon in the top-right corner to switch between dark and light themes

## Project Structure

```
RandomFox/
├── index.html      # Main HTML structure
├── style.css       # Styling and theme definitions
├── script.js       # Application logic and API integration
└── README.md       # This file
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables, animations, and responsive design
- **Vanilla JavaScript**: No frameworks or libraries required
- **LocalStorage API**: For persisting user preferences and favorites
- **Fetch API**: For retrieving random fox images

## API

This project uses the [randomfox.ca API](https://randomfox.ca):
- **Endpoint**: `https://randomfox.ca/floof/`
- **Response**: JSON object with an `image` property containing the image URL

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript features
- CSS Custom Properties (CSS Variables)
- LocalStorage API
- Fetch API

## Features in Detail

### Theme Toggle
- Persistent theme preference saved in localStorage
- Smooth transitions between light and dark modes
- Accessible with keyboard navigation support

### Favorites Management
- Add/remove favorites with a single click
- Visual indicator for favorited images
- Grid layout in favorites modal
- Remove favorites directly from the modal

### View Counter
- Automatically increments when a new fox is loaded
- Persists across browser sessions
- Resets only when localStorage is cleared

### Loading States
- Skeleton loader animation while images load
- Disabled button states during loading
- Error handling for failed image loads

## Customization

You can easily customize the app by modifying:

- **Colors**: Edit CSS variables in `style.css` (lines 7-31)
- **API Endpoint**: Change the fetch URL in `script.js` (line 203)
- **Styling**: Modify classes in `style.css` to match your preferences

## License

This project is open source and available for personal and educational use.

## Credits

- **API**: Powered by [randomfox.ca](https://randomfox.ca)
- **Font**: Open Sans from Google Fonts

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

Enjoy browsing adorable foxes! 🦊✨

