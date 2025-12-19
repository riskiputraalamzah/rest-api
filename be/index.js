const express = require('express');
const cors = require('cors');
const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database file path
const DB_PATH = path.join(__dirname, 'database.sqlite');

let db;

// Initialize SQLite database
async function initDatabase() {
    const SQL = await initSqlJs();

    // Load existing database or create new one
    if (fs.existsSync(DB_PATH)) {
        const fileBuffer = fs.readFileSync(DB_PATH);
        db = new SQL.Database(fileBuffer);
        console.log('📁 Database loaded from file');
    } else {
        db = new SQL.Database();
        console.log('📁 New database created');
    }

    // Create tasks table if not exists
    db.run(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT DEFAULT '',
            completed INTEGER DEFAULT 0,
            createdAt TEXT NOT NULL,
            updatedAt TEXT NOT NULL
        )
    `);

    saveDatabase();
    console.log('✅ Database initialized successfully');
}

// Save database to file
function saveDatabase() {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
}

// ==================== CRUD ENDPOINTS ====================

// GET - Mendapatkan semua tasks
app.get('/api/tasks', (req, res) => {
    try {
        const result = db.exec('SELECT * FROM tasks ORDER BY id DESC');
        const tasks = result.length > 0 ? result[0].values.map(row => ({
            id: row[0],
            title: row[1],
            description: row[2],
            completed: row[3] === 1,
            createdAt: row[4],
            updatedAt: row[5]
        })) : [];

        res.json({
            success: true,
            message: 'Berhasil mengambil semua tasks',
            data: tasks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil tasks',
            error: error.message
        });
    }
});

// GET - Mendapatkan task berdasarkan ID
app.get('/api/tasks/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
        stmt.bind([id]);

        if (stmt.step()) {
            const row = stmt.get();
            const task = {
                id: row[0],
                title: row[1],
                description: row[2],
                completed: row[3] === 1,
                createdAt: row[4],
                updatedAt: row[5]
            };
            stmt.free();

            res.json({
                success: true,
                message: 'Berhasil mengambil task',
                data: task
            });
        } else {
            stmt.free();
            res.status(404).json({
                success: false,
                message: 'Task tidak ditemukan',
                data: null
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil task',
            error: error.message
        });
    }
});

// POST - Membuat task baru
app.post('/api/tasks', (req, res) => {
    try {
        const { title, description } = req.body;

        // Validasi input
        if (!title || title.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Title wajib diisi',
                data: null
            });
        }

        const now = new Date().toISOString();
        const stmt = db.prepare(`
            INSERT INTO tasks (title, description, completed, createdAt, updatedAt)
            VALUES (?, ?, 0, ?, ?)
        `);
        stmt.run([title.trim(), description ? description.trim() : '', now, now]);
        stmt.free();

        // Get the inserted task
        const lastId = db.exec('SELECT last_insert_rowid()')[0].values[0][0];
        const result = db.exec(`SELECT * FROM tasks WHERE id = ${lastId}`);
        const row = result[0].values[0];

        const newTask = {
            id: row[0],
            title: row[1],
            description: row[2],
            completed: row[3] === 1,
            createdAt: row[4],
            updatedAt: row[5]
        };

        saveDatabase();

        res.status(201).json({
            success: true,
            message: 'Task berhasil dibuat',
            data: newTask
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Gagal membuat task',
            error: error.message
        });
    }
});

// PUT - Mengupdate task berdasarkan ID
app.put('/api/tasks/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);

        // Check if task exists
        const checkStmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
        checkStmt.bind([id]);
        if (!checkStmt.step()) {
            checkStmt.free();
            return res.status(404).json({
                success: false,
                message: 'Task tidak ditemukan',
                data: null
            });
        }
        checkStmt.free();

        const { title, description, completed } = req.body;

        // Build update query dynamically
        const updates = [];
        const values = [];

        if (title !== undefined) {
            if (title.trim() === '') {
                return res.status(400).json({
                    success: false,
                    message: 'Title tidak boleh kosong',
                    data: null
                });
            }
            updates.push('title = ?');
            values.push(title.trim());
        }

        if (description !== undefined) {
            updates.push('description = ?');
            values.push(description.trim());
        }

        if (completed !== undefined) {
            updates.push('completed = ?');
            values.push(completed ? 1 : 0);
        }

        if (updates.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Tidak ada field yang diupdate',
                data: null
            });
        }

        updates.push('updatedAt = ?');
        values.push(new Date().toISOString());
        values.push(id);

        const updateQuery = `UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`;
        db.run(updateQuery, values);

        // Get updated task
        const result = db.exec(`SELECT * FROM tasks WHERE id = ${id}`);
        const row = result[0].values[0];

        const updatedTask = {
            id: row[0],
            title: row[1],
            description: row[2],
            completed: row[3] === 1,
            createdAt: row[4],
            updatedAt: row[5]
        };

        saveDatabase();

        res.json({
            success: true,
            message: 'Task berhasil diupdate',
            data: updatedTask
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Gagal mengupdate task',
            error: error.message
        });
    }
});

// DELETE - Menghapus task berdasarkan ID
app.delete('/api/tasks/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);

        // Get task before deleting
        const checkResult = db.exec(`SELECT * FROM tasks WHERE id = ${id}`);
        if (checkResult.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task tidak ditemukan',
                data: null
            });
        }

        const row = checkResult[0].values[0];
        const deletedTask = {
            id: row[0],
            title: row[1],
            description: row[2],
            completed: row[3] === 1,
            createdAt: row[4],
            updatedAt: row[5]
        };

        db.run('DELETE FROM tasks WHERE id = ?', [id]);
        saveDatabase();

        res.json({
            success: true,
            message: 'Task berhasil dihapus',
            data: deletedTask
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Gagal menghapus task',
            error: error.message
        });
    }
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to To-Do List API with SQLite',
        endpoints: {
            getAllTasks: 'GET /api/tasks',
            getTaskById: 'GET /api/tasks/:id',
            createTask: 'POST /api/tasks',
            updateTask: 'PUT /api/tasks/:id',
            deleteTask: 'DELETE /api/tasks/:id'
        }
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint tidak ditemukan',
        data: null
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Terjadi kesalahan pada server',
        data: null
    });
});

// Start server after database initialization
initDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
        console.log(`📋 To-Do List API dengan SQLite siap digunakan!`);
    });
}).catch(err => {
    console.error('❌ Failed to initialize database:', err);
    process.exit(1);
});
