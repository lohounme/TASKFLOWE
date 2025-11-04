class Constants {
  // API Base URL - Change this to your backend URL
  static const String baseUrl = 'http://localhost:3000/api';
  // For Android emulator, use: 'http://10.0.2.2:3000/api'
  // For iOS simulator, use: 'http://localhost:3000/api'
  // For physical device, use your computer's IP: 'http://YOUR_IP:3000/api'
  
  // API Endpoints
  static const String registerEndpoint = '/auth/register';
  static const String loginEndpoint = '/auth/login';
  static const String verify2FAEndpoint = '/auth/verify-2fa';
  static const String logoutEndpoint = '/auth/logout';
  static const String tasksEndpoint = '/tasks';
  
  // Storage Keys
  static const String tokenKey = 'auth_token';
  static const String userEmailKey = 'user_email';
  static const String userIdKey = 'user_id';
  
  // App Info
  static const String appName = 'TASKFLOW';
  static const int maxActiveTasks = 3;
}
