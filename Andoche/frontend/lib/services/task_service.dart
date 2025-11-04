import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/task.dart';
import '../utils/constants.dart';
import 'auth_service.dart';

class TaskService {
  final AuthService _authService = AuthService();

  Future<String?> _getAuthToken() async {
    return await _authService.getToken();
  }

  Future<List<Task>> getTasks() async {
    try {
      final token = await _getAuthToken();
      if (token == null) {
        throw Exception('Non authentifié');
      }

      final response = await http.get(
        Uri.parse('${Constants.baseUrl}${Constants.tasksEndpoint}'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final List<dynamic> tasksJson = data['tasks'];
        return tasksJson.map((json) => Task.fromJson(json)).toList();
      } else if (response.statusCode == 401) {
        throw Exception('Non authentifié');
      } else {
        final data = jsonDecode(response.body);
        throw Exception(data['error'] ?? 'Erreur lors de la récupération des tâches');
      }
    } catch (e) {
      rethrow;
    }
  }

  Future<Task> createTask(String title, {String? description}) async {
    try {
      final token = await _getAuthToken();
      if (token == null) {
        throw Exception('Non authentifié');
      }

      final response = await http.post(
        Uri.parse('${Constants.baseUrl}${Constants.tasksEndpoint}'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
        body: jsonEncode({
          'title': title,
          'description': description,
        }),
      );

      if (response.statusCode == 201) {
        final data = jsonDecode(response.body);
        return Task.fromJson(data['task']);
      } else if (response.statusCode == 401) {
        throw Exception('Non authentifié');
      } else {
        final data = jsonDecode(response.body);
        throw Exception(data['error'] ?? 'Erreur lors de la création de la tâche');
      }
    } catch (e) {
      rethrow;
    }
  }

  Future<Task> updateTask(
    String taskId, {
    String? title,
    String? description,
    bool? completed,
  }) async {
    try {
      final token = await _getAuthToken();
      if (token == null) {
        throw Exception('Non authentifié');
      }

      final Map<String, dynamic> body = {};
      if (title != null) body['title'] = title;
      if (description != null) body['description'] = description;
      if (completed != null) body['completed'] = completed;

      final response = await http.patch(
        Uri.parse('${Constants.baseUrl}${Constants.tasksEndpoint}/$taskId'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
        body: jsonEncode(body),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return Task.fromJson(data['task']);
      } else if (response.statusCode == 401) {
        throw Exception('Non authentifié');
      } else {
        final data = jsonDecode(response.body);
        throw Exception(data['error'] ?? 'Erreur lors de la modification de la tâche');
      }
    } catch (e) {
      rethrow;
    }
  }

  Future<void> deleteTask(String taskId) async {
    try {
      final token = await _getAuthToken();
      if (token == null) {
        throw Exception('Non authentifié');
      }

      final response = await http.delete(
        Uri.parse('${Constants.baseUrl}${Constants.tasksEndpoint}/$taskId'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
      );

      if (response.statusCode == 200) {
        return;
      } else if (response.statusCode == 401) {
        throw Exception('Non authentifié');
      } else {
        final data = jsonDecode(response.body);
        throw Exception(data['error'] ?? 'Erreur lors de la suppression de la tâche');
      }
    } catch (e) {
      rethrow;
    }
  }
}
