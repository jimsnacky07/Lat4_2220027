import SQLite from 'react-native-sqlite-storage';
const db = SQLite.openDatabase(
  {
    name: 'dbmobile2_2220027.db', // ganti sesuai dengan nobp kalian masing-masing
    location: 'default',
  },
  () => console.log('Database opened'),
  error => console.log('Database error: ' + error),
);
// Membuat tabel "informasi", ganti yang ada nobpnya menjadi nobp kalian masingmasing
export const createTables = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS informasi_2220027 (
id INTEGER PRIMARY KEY AUTOINCREMENT,
tanggal_2220027 TEXT,
judul_2220027 TEXT,
deskripsi_2220027 TEXT,
gambar_2220027 TEXT
)`,
      [],
      () => console.log('Table "informasi" berhasil dibuat'),
      error => console.log('Error membuat table "informasi":', error),
    );
  });
};
// Mengambil semua data dari tabel "informasi"
export const getInformasi = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM informasi_2220027 ORDER BY id DESC',
        [],
        (_, { rows }) => {
          const data = [];
          for (let i = 0; i < rows.length; i++) {
            data.push(rows.item(i));
          }
          resolve(data);
        },
        (_, error) => {
          console.error('Error dalam eksekusi SQL:', error);
          reject(error);
        },
      );
    });
  });
};

// Menyimpan data informasi baru
export const simpanInformasi = (judul, deskripsi, gambar, tanggal) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO informasi_2220027 (judul_2220027, deskripsi_2220027, gambar_2220027, tanggal_2220027) VALUES (?, ?, ?, ?)',
        [judul, deskripsi, gambar, tanggal],
        (_, { insertId }) => {
          console.log('Data informasi berhasil disimpan dengan ID:', insertId);
          resolve(insertId);
        },
        (_, error) => {
          console.error('Error menyimpan data informasi:', error);
          reject(error);
        },
      );
    });
  });
};

// Menghapus data informasi
export const hapusInformasi = id => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'DELETE FROM informasi_2220027 WHERE id = ?',
        [id],
        (_, { rowsAffected }) => {
          console.log(
            'Data informasi berhasil dihapus, rows affected:',
            rowsAffected,
          );
          resolve(rowsAffected);
        },
        (_, error) => {
          console.error('Error menghapus data informasi:', error);
          reject(error);
        },
      );
    });
  });
};

export const getInformasiById = id => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM informasi_2220027 WHERE id = ?',
        [id],
        (_, { rows }) => {
          if (rows.length > 0) {
            const data = rows.item(0); // Ambil data pertama
            resolve(data);
          } else {
            reject(new Error('Data tidak ditemukan'));
          }
        },
        (_, error) => reject(error),
      );
    });
  });
};
export const updateInformasi = (id, judul, deskripsi, gambar, tanggal) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'UPDATE informasi_2220027 SET judul_2220027 = ?, deskripsi_2220027 = ?, gambar_2220027 = ?, tanggal_2220027 = ? WHERE id = ?',
        [judul, deskripsi, gambar, tanggal, id],
        (_, results) => {
          console.log(
            'Data informasi berhasil diupdate, rows affected:',
            results,
          );
          resolve(results);
        },
        (_, error) => {
          console.error('Error mengupdate data informasi:', error);
          reject(error);
        },
      );
    });
  });
};

export const createTablesContact = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS contactperson_2220027 (
id INTEGER PRIMARY KEY AUTOINCREMENT,
namalengkap_2220027 TEXT,
nohp_2220027 TEXT,
email_2220027 TEXT,
alamat_2220027 TEXT,
fotoprofile_2220027 TEXT
)`,
      [],
      () => console.log('Table "contactperson" berhasil dibuat'),
      error => console.log('Error membuat table "contactperson":', error),
    );
  });
};
export const getContact = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM contactperson_2220027 ORDER BY id DESC',
        [],
        (_, { rows }) => {
          const data = [];
          for (let i = 0; i < rows.length; i++) {
            data.push(rows.item(i));
          }
          resolve(data);
        },
        (_, error) => {
          console.error('Error dalam eksekusi SQL:', error);
          reject(error);
        },
      );
    });
  });
};
export const simpanContact = (
  namalengkap,
  nohp,
  email,
  alamat,
  fotoprofile,
) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO contactperson_2220027 (namalengkap_2220027, nohp_2220027, email_2220027, alamat_2220027, fotoprofile_2220027) VALUES (?, ?, ?, ?, ?)',
        [namalengkap, nohp, email, alamat, fotoprofile],
        (_, { insertId }) => {
          console.log(
            'Data contactperson berhasil disimpan dengan ID:',
            insertId,
          );
          resolve(insertId);
        },
        (_, error) => {
          console.error('Error menyimpan data contactperson:', error);
          reject(error);
        },
      );
    });
  });
};
export const editContact = (
  id,
  namalengkap,
  nohp,
  email,
  alamat,
  fotoprofile,
) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'UPDATE contactperson_2220027 SET namalengkap_2220027 = ?, nohp_2220027 = ?, email_2220027 = ?, alamat_2220027 = ?, fotoprofile_2220027 = ? WHERE id = ?',
        [namalengkap, nohp, email, alamat, fotoprofile, id],
        (_, results) => {
          console.log(
            'Data contactperson berhasil diupdate, rows affected:',
            results,
          );
          resolve(results);
        },
        (_, error) => {
          console.error('Error mengupdate data contactperson:', error);
          reject(error);
        },
      );
    });
  });
};
export const hapusContact = id => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'DELETE FROM contactperson_2220027 WHERE id = ?',
        [id],
        (_, { rowsAffected }) => {
          console.log(
            'Data contactperson berhasil dihapus, rows affected:',
            rowsAffected,
          );
          resolve(rowsAffected);
        },
        (_, error) => {
          console.error('Error menghapus data contactperson:', error);
          reject(error);
        },
      );
    });
  });
};
export const getContactById = id => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM contactperson_2220027 WHERE id = ?',
        [id],
        (_, { rows }) => {
          if (rows.length > 0) {
            const data = rows.item(0); // Ambil data pertama
            resolve(data);
          } else {
            reject(new Error('Data tidak ditemukan'));
          }
        },
        (_, error) => reject(error),
      );
    });
  });
};

export const createUsersTable = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS users_2220027 (
          id_2220027 INTEGER PRIMARY KEY AUTOINCREMENT,
          username_2220027 TEXT NOT NULL,
          password_2220027 TEXT NOT NULL,
          email_2220027 TEXT NOT NULL,
          namalengkap_2220027 TEXT NOT NULL
        )`,
      [],
      () => console.log('Table "users_2220027" berhasil dibuat'),
      error => console.log('error membuat table "users_2220027" :', error),
    );
  });
};

export const registerUser = (username, password, email, namalengkap) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO users_2220027 (username_2220027, password_2220027, email_2220027, namalengkap_2220027) VALUES (?, ?, ?, ?)',
        [username, password, email, namalengkap],
        (_, results) => resolve(results),
        (_, error) => reject(error),
      );
    });
  });
};

// Perintah untuk verifikasi login pengguna
export const verifyLogin = (username, password) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM users_2220027 WHERE username_2220027 = ? AND password_2220027 = ?',
        [username, password],
        (_, { rows }) => {
          if (rows.length > 0) {
            resolve(rows.item(0));
          } else {
            reject('Username atau Password salah');
          }
        },
        (_, error) => reject(error),
      );
    });
  });
};

export default db;
