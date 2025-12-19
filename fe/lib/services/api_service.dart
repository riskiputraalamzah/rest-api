import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/task.dart';

class ApiService {
  // Base URL - Sesuaikan dengan platform:
  // - Chrome/Web/Desktop: localhost
  // - Android Emulator: 10.0.2.2
  // - Device Fisik: IP address komputer (contoh: 192.168.1.x)
  static const String baseUrl = 'http://localhost:3000/api';

  // GET - Mendapatkan semua tasks
  Future<List<Task>> getTasks() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/tasks'));

      if (response.statusCode == 200) {
        final Map<String, dynamic> data = json.decode(response.body);
        if (data['success'] == true) {
          final List<dynamic> tasksJson = data['data'];
          return tasksJson.map((json) => Task.fromJson(json)).toList();
        }
      }
      throw Exception('Failed to load tasks');
    } catch (e) {
      throw Exception('Error: $e');
    }
  }

  // GET - Mendapatkan task by ID
  Future<Task> getTaskById(int id) async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/tasks/$id'));

      if (response.statusCode == 200) {
        final Map<String, dynamic> data = json.decode(response.body);
        if (data['success'] == true) {
          return Task.fromJson(data['data']);
        }
      }
      throw Exception('Task not found');
    } catch (e) {
      throw Exception('Error: $e');
    }
  }

  // POST - Membuat task baru
  Future<Task> createTask(Task task) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/tasks'),
        headers: {'Content-Type': 'application/json'},
        body: json.encode(task.toJson()),
      );

      if (response.statusCode == 201) {
        final Map<String, dynamic> data = json.decode(response.body);
        if (data['success'] == true) {
          return Task.fromJson(data['data']);
        }
      }
      throw Exception('Failed to create task');
    } catch (e) {
      throw Exception('Error: $e');
    }
  }

  // PUT - Update task
  Future<Task> updateTask(int id, Task task) async {
    try {
      final response = await http.put(
        Uri.parse('$baseUrl/tasks/$id'),
        headers: {'Content-Type': 'application/json'},
        body: json.encode(task.toJson()),
      );

      if (response.statusCode == 200) {
        final Map<String, dynamic> data = json.decode(response.body);
        if (data['success'] == true) {
          return Task.fromJson(data['data']);
        }
      }
      throw Exception('Failed to update task');
    } catch (e) {
      throw Exception('Error: $e');
    }
  }

  // DELETE - Hapus task
  Future<bool> deleteTask(int id) async {
    try {
      final response = await http.delete(Uri.parse('$baseUrl/tasks/$id'));

      if (response.statusCode == 200) {
        final Map<String, dynamic> data = json.decode(response.body);
        return data['success'] == true;
      }
      return false;
    } catch (e) {
      throw Exception('Error: $e');
    }
  }

  // Toggle task completion
  Future<Task> toggleTaskCompletion(int id, bool completed) async {
    try {
      final response = await http.put(
        Uri.parse('$baseUrl/tasks/$id'),
        headers: {'Content-Type': 'application/json'},
        body: json.encode({'completed': completed}),
      );

      if (response.statusCode == 200) {
        final Map<String, dynamic> data = json.decode(response.body);
        if (data['success'] == true) {
          return Task.fromJson(data['data']);
        }
      }
      throw Exception('Failed to toggle task');
    } catch (e) {
      throw Exception('Error: $e');
    }
  }
}
