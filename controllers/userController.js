// Simulação de banco de dados em memória
let users = [
  { id: 1, name: 'João Silva', email: 'joao@example.com' },
  { id: 2, name: 'Maria Santos', email: 'maria@example.com' },
];

let nextId = 3;

const userController = {
  // GET /api/users
  getAll: (req, res, next) => {
    try {
      res.json({
        success: true,
        data: users,
        count: users.length,
      });
    } catch (error) {
      next(error);
    }
  },

  // GET /api/users/:id
  getById: (req, res, next) => {
    try {
      const id = parseInt(req.params.id);
      const user = users.find((u) => u.id === id);

      if (!user) {
        const error = new Error('Usuário não encontrado');
        error.statusCode = 404;
        return next(error);
      }

      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },

  // POST /api/users
  create: (req, res, next) => {
    try {
      const { name, email } = req.body;

      if (!name || !email) {
        const error = new Error('Nome e email são obrigatórios');
        error.statusCode = 400;
        return next(error);
      }

      // Verificar se email já existe
      const existingUser = users.find((u) => u.email === email);
      if (existingUser) {
        const error = new Error('Email já está em uso');
        error.statusCode = 409;
        return next(error);
      }

      const newUser = {
        id: nextId++,
        name,
        email,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);

      res.status(201).json({
        success: true,
        message: 'Usuário criado com sucesso',
        data: newUser,
      });
    } catch (error) {
      next(error);
    }
  },

  // PUT /api/users/:id
  update: (req, res, next) => {
    try {
      const id = parseInt(req.params.id);
      const { name, email } = req.body;

      const userIndex = users.findIndex((u) => u.id === id);

      if (userIndex === -1) {
        const error = new Error('Usuário não encontrado');
        error.statusCode = 404;
        return next(error);
      }

      // Verificar se email já existe em outro usuário
      if (email) {
        const existingUser = users.find((u) => u.email === email && u.id !== id);
        if (existingUser) {
          const error = new Error('Email já está em uso');
          error.statusCode = 409;
          return next(error);
        }
      }

      const updatedUser = {
        ...users[userIndex],
        ...(name && { name }),
        ...(email && { email }),
        updatedAt: new Date().toISOString(),
      };

      users[userIndex] = updatedUser;

      res.json({
        success: true,
        message: 'Usuário atualizado com sucesso',
        data: updatedUser,
      });
    } catch (error) {
      next(error);
    }
  },

  // DELETE /api/users/:id
  delete: (req, res, next) => {
    try {
      const id = parseInt(req.params.id);
      const userIndex = users.findIndex((u) => u.id === id);

      if (userIndex === -1) {
        const error = new Error('Usuário não encontrado');
        error.statusCode = 404;
        return next(error);
      }

      users.splice(userIndex, 1);

      res.json({
        success: true,
        message: 'Usuário deletado com sucesso',
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = userController;

