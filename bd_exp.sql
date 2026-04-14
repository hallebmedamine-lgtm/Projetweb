-- XAMPP-Lite
-- version 8.4.1
-- https://xampplite.sf.net/
--
-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : mar. 24 mars 2026 à 19:53
-- Version du serveur : 11.4.4-MariaDB-log
-- Version de PHP : 8.4.1

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `bd_exp`
--

-- --------------------------------------------------------

--
-- Structure de la table `assure`
--

CREATE TABLE `assure` (
  `Matricule` char(10) NOT NULL,
  `NCIN` char(8) NOT NULL,
  `Nom` varchar(30) NOT NULL,
  `Prenom` varchar(30) NOT NULL,
  `EtatCivil` char(1) NOT NULL,
  `NbrEnfant` int(11) NOT NULL,
  `NumType` int(11) NOT NULL
) ;

--
-- Déchargement des données de la table `assure`
--

INSERT INTO `assure` (`Matricule`, `NCIN`, `Nom`, `Prenom`, `EtatCivil`, `NbrEnfant`, `NumType`) VALUES
('5000030000', '08800000', 'Hammami ', 'Ons', 'D', 1, 2),
('8000060000', '09900000', 'Kefi', 'Walid', 'C', 0, 3),
('9000500000', '05500000', 'Jerbi', 'Salma', 'M', 2, 1);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `assure`
--
ALTER TABLE `assure`
  ADD PRIMARY KEY (`Matricule`),
  ADD UNIQUE KEY `NCIN` (`NCIN`),
  ADD KEY `NumType` (`NumType`);

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `assure`
--
ALTER TABLE `assure`
  ADD CONSTRAINT `assure_ibfk_1` FOREIGN KEY (`NumType`) REFERENCES `type` (`NumType`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
