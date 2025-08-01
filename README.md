# WebAuthn FIDO2 Passkey Authentication Frontend

A modern React frontend application demonstrating FIDO2 passkey authentication using WebAuthn standards. This application provides a clean, user-friendly interface for registering and authenticating users with passkeys (biometric authentication, security keys, or platform authenticators).

## Features

- 🔐 **Passkey Registration**: Register new users with FIDO2 passkeys
- 🔑 **Passkey Authentication**: Secure login using registered passkeys
- ✅ **Browser Compatibility Check**: Automatic detection of WebAuthn support
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🔄 **Real-time Status Updates**: Live feedback during authentication flows
- 🛡️ **Secure Communication**: CORS-enabled secure API communication

## Technology Stack

- **React 18+** - Modern React with hooks
- **@simplewebauthn/browser** - WebAuthn client library
- **Axios** - HTTP client for API communication
- **CSS Modules** - Scoped styling
- **FIDO2/WebAuthn** - Industry standard for passwordless authentication

## Prerequisites

- Node.js 16+ and npm/yarn
- Modern browser with WebAuthn support
- Backend API server running (expected at `http://localhost:4000`)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd webauthn-node-example-frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
yarn start
```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

### Registration Flow

1. Enter a unique username in the input field
2. Click the "Register" button
3. Follow your browser's prompts to create a passkey:
   - Use your device's biometric authentication (fingerprint, face ID)
   - Insert and activate a security key
   - Use your device's PIN or password
4. Upon successful registration, you'll see a success message

### Authentication Flow

1. Enter your registered username
2. Click the "Login" button
3. Authenticate using your registered passkey
4. Upon successful authentication, you'll see a success message

## API Endpoints

The frontend communicates with the following backend endpoints:

- `GET /generate-registration-options?username={username}` - Get registration challenge
- `POST /verify-registration` - Verify registration response
- `GET /generate-authentication-options` - Get authentication challenge
- `POST /verify-authentication` - Verify authentication response

## Browser Support

This application requires browsers that support the WebAuthn API:

- ✅ Chrome 67+
- ✅ Firefox 60+
- ✅ Safari 14+
- ✅ Edge 18+

The app automatically detects browser compatibility and displays appropriate messages.

## Configuration

### API Base URL

The API base URL is configured in `src/App.jsx`:

```javascript
const API = "http://localhost:4000";
```

Update this value to point to your backend server.

### CORS Configuration

The application expects the backend to support CORS with credentials. Ensure your backend server is configured to:

- Accept requests from your frontend domain
- Support credentials (`withCredentials: true`)
- Handle preflight OPTIONS requests

## Project Structure

```
src/
├── App.jsx              # Main application component
├── App.module.css       # Component styles
└── index.js            # Application entry point
```

## Key Components

### Main App Component

The `App.jsx` component handles:

- WebAuthn browser support detection
- User input management
- Registration and authentication flows
- Error handling and status updates
- Loading states

### State Management

The application uses React hooks for state management:

- `username` - Current username input
- `status` - Current operation status/messages
- `loading` - Loading state during API calls
- `webAuthnSupported` - Browser compatibility flag

## Error Handling

The application handles various error scenarios:

- Browser incompatibility
- Empty username validation
- Network/API errors
- WebAuthn operation failures
- Invalid server responses

## Security Considerations

- All API calls use credentials for session management
- WebAuthn provides cryptographic security
- No passwords are stored or transmitted
- Biometric data never leaves the user's device
- Implements proper CORS handling

## Development

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests (if configured)

### Debugging

Enable browser developer tools to inspect:

- Network requests to the backend API
- Console logs for registration/authentication flows
- WebAuthn API calls and responses

## Troubleshooting

### Common Issues

1. **"Passkeys not supported"**: Update to a modern browser or check HTTPS requirement
2. **Network errors**: Ensure backend server is running on `http://localhost:4000`
3. **CORS errors**: Configure backend to accept requests from frontend domain
4. **Registration fails**: Check username uniqueness and server logs
5. **Authentication fails**: Ensure user is registered and using correct authenticator

### HTTPS Requirement

WebAuthn requires HTTPS in production. For development:
- Localhost works over HTTP
- Use HTTPS for any other domains
- Configure SSL certificates for production deployment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For issues and questions:
- Check browser compatibility
- Verify backend server is running
- Review console logs for detailed error messages
- Ensure HTTPS is used in production environments
