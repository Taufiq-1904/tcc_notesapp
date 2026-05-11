CREATE TABLE notes (
  id             INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  judul          VARCHAR(255)  NOT NULL,
  isi            TEXT          NOT NULL,
  tanggal_dibuat DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);