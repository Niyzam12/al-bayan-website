-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 07, 2025 at 01:21 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `jurnalistik`
--

-- --------------------------------------------------------

--
-- Table structure for table `artikel`
--

CREATE TABLE `artikel` (
  `id` int(11) NOT NULL,
  `judul` varchar(255) NOT NULL,
  `kategori` varchar(100) DEFAULT NULL,
  `isi` text DEFAULT NULL,
  `tanggal` timestamp NOT NULL DEFAULT current_timestamp(),
  `is_hero` tinyint(1) DEFAULT 0,
  `gambar` varchar(255) DEFAULT NULL,
  `status` varchar(20) DEFAULT 'published',
  `penulis` varchar(150) DEFAULT NULL,
  `tags` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `artikel`
--

INSERT INTO `artikel` (`id`, `judul`, `kategori`, `isi`, `tanggal`, `is_hero`, `gambar`, `status`, `penulis`, `tags`, `created_at`, `updated_at`) VALUES
(14, 'l knk', 'Sejarah Tafsir', 'd lfkkdjTidur adalah kebutuhan manusia yang sangat penting untuk menjaga kesehatan fisik dan mental, karena saat tidur organ tubuh kita juga beristirahat. Kalau kamu tidak tidur, pasti kamu akan merasa kelelahan dan bisa menyebabkan kematian lho. \r\n\r\nMemiliki waktu tidur yang cukup dan berkualitas adalah kunci untuk merasa segar dan bugar sepanjang hari. Namun, seringkali kita mengabaikan pentingnya waktu tidur yang cukup, dan hal ini dapat berdampak negatif bagi kesehatan kita secara keseluruhan. \r\n\r\n \r\n\r\nBerapa Lama Waktu Ideal Tidur?\r\n\r\nMenurut National Sleep Foundation, waktu tidur ideal untuk orang dewasa adalah antara 7-9 jam per malam. Jika kurang dari jam tersebut, mungkin tidak akan berdampak dalam jangka pendek. Namun, jika dilakukan berulang, akan berdampak di jangka panjang.\r\n\r\nPenting untuk diingat bahwa kebutuhan tidur setiap individu dapat bervariasi, tergantung pada faktor-faktor seperti usia, tingkat aktivitas fisik, kesehatan secara keseluruhan, dan faktor genetik. Waktu ideal tersebut bisa dijadikan landasan untuk memulai hidup sehat.\r\n\r\n \r\n\r\nPola Tidur yang Sehat\r\n\r\nSelain durasi tidur yang cukup, penting juga untuk menjaga pola tidur yang sehat. Kita juga bisa menciptakan lingkungan tidur yang nyaman dan tenang setiap malamnya. \r\n\r\nKamu harus bisa menghindari kebiasaan yang dapat mengganggu tidur, seperti mengkonsumsi kafein atau alkohol sebelum tidur, serta menggunakan gadget elektronik di tempat tidur.\r\n\r\n \r\n\r\nPentingnya Waktu Tidur yang Cukup\r\n\r\nTidur yang cukup memiliki banyak manfaat bagi kesehatan kita. Ini tidak hanya membantu tubuh untuk pulih dan memperbaiki diri setelah seharian aktivitas, tetapi juga berdampak positif pada kinerja otak, mood, dan daya tahan tubuh terhadap penyakit. \r\n\r\nSelain itu, tidur yang cukup juga dapat mengurangi risiko terjadinya berbagai masalah kesehatan kronis, seperti obesitas, diabetes, penyakit jantung, dan depresi.\r\n\r\n \r\n\r\nTips untuk Memperbaiki Kualitas Tidur\r\n\r\nJika kamu mengalami kesulitan tidur atau ingin meningkatkan kualitas tidur kamu, ada beberapa tips yang bisa kamu coba:\r\n\r\nTetapkan jadwal tidur yang konsisten, termasuk pada akhir pekan.\r\nBuat lingkungan tidur yang nyaman dengan suhu yang sejuk, pencahayaan yang redup, dan tempat tidur yang nyaman.\r\nHindari makan makanan berat atau minuman berkafein beberapa jam sebelum tidur.\r\nLatihan relaksasi seperti meditasi atau pernapasan dalam untuk membantu menenangkan pikiran sebelum tidur.\r\nBatasi penggunaan gadget elektronik di tempat tidur, dan hindari menonton televisi atau menggunakan komputer sebelum tidur.\r\n ', '2025-12-05 15:59:36', 0, 'Screenshot_2025-09-19_151528.png', 'published', NULL, NULL, '2025-12-07 01:22:50', '2025-12-07 04:56:47'),
(16, 'nfls mdnfm', 'Khazanah', 'Tidur adalah kebutuhan manusia yang sangat penting untuk menjaga kesehatan fisik dan mental, karena saat tidur organ tubuh kita juga beristirahat. Kalau kamu tidak tidur, pasti kamu akan merasa kelelahan dan bisa menyebabkan kematian lho. \r\n\r\nMemiliki waktu tidur yang cukup dan berkualitas adalah kunci untuk merasa segar dan bugar sepanjang hari. Namun, seringkali kita mengabaikan pentingnya waktu tidur yang cukup, dan hal ini dapat berdampak negatif bagi kesehatan kita secara keseluruhan. \r\n\r\n \r\n\r\nBerapa Lama Waktu Ideal Tidur?\r\n\r\nMenurut National Sleep Foundation, waktu tidur ideal untuk orang dewasa adalah antara 7-9 jam per malam. Jika kurang dari jam tersebut, mungkin tidak akan berdampak dalam jangka pendek. Namun, jika dilakukan berulang, akan berdampak di jangka panjang.\r\n\r\nPenting untuk diingat bahwa kebutuhan tidur setiap individu dapat bervariasi, tergantung pada faktor-faktor seperti usia, tingkat aktivitas fisik, kesehatan secara keseluruhan, dan faktor genetik. Waktu ideal tersebut bisa dijadikan landasan untuk memulai hidup sehat.\r\n\r\n \r\n\r\nPola Tidur yang Sehat\r\n\r\nSelain durasi tidur yang cukup, penting juga untuk menjaga pola tidur yang sehat. Kita juga bisa menciptakan lingkungan tidur yang nyaman dan tenang setiap malamnya. \r\n\r\nKamu harus bisa menghindari kebiasaan yang dapat mengganggu tidur, seperti mengkonsumsi kafein atau alkohol sebelum tidur, serta menggunakan gadget elektronik di tempat tidur.\r\n\r\n \r\n\r\nPentingnya Waktu Tidur yang Cukup\r\n\r\nTidur yang cukup memiliki banyak manfaat bagi kesehatan kita. Ini tidak hanya membantu tubuh untuk pulih dan memperbaiki diri setelah seharian aktivitas, tetapi juga berdampak positif pada kinerja otak, mood, dan daya tahan tubuh terhadap penyakit. \r\n\r\nSelain itu, tidur yang cukup juga dapat mengurangi risiko terjadinya berbagai masalah kesehatan kronis, seperti obesitas, diabetes, penyakit jantung, dan depresi.\r\n\r\n \r\n\r\nTips untuk Memperbaiki Kualitas Tidur\r\n\r\nJika kamu mengalami kesulitan tidur atau ingin meningkatkan kualitas tidur kamu, ada beberapa tips yang bisa kamu coba:\r\n\r\nTetapkan jadwal tidur yang konsisten, termasuk pada akhir pekan.\r\nBuat lingkungan tidur yang nyaman dengan suhu yang sejuk, pencahayaan yang redup, dan tempat tidur yang nyaman.\r\nHindari makan makanan berat atau minuman berkafein beberapa jam sebelum tidur.\r\nLatihan relaksasi seperti meditasi atau pernapasan dalam untuk membantu menenangkan pikiran sebelum tidur.\r\nBatasi penggunaan gadget elektronik di tempat tidur, dan hindari menonton televisi atau menggunakan komputer sebelum tidur.\r\n ', '2025-12-05 15:59:57', 0, 'Screenshot_2025-10-21_110701.png', 'published', NULL, NULL, '2025-12-07 01:22:50', '2025-12-07 03:55:13'),
(19, 'Contoh artikel percobaan', 'Sejarah Tafsir', 'Tidur adalah kebutuhan manusia yang sangat penting untuk menjaga kesehatan fisik dan mental, karena saat tidur organ tubuh kita juga beristirahat. Kalau kamu tidak tidur, pasti kamu akan merasa kelelahan dan bisa menyebabkan kematian lho. \r\n\r\nMemiliki waktu tidur yang cukup dan berkualitas adalah kunci untuk merasa segar dan bugar sepanjang hari. Namun, seringkali kita mengabaikan pentingnya waktu tidur yang cukup, dan hal ini dapat berdampak negatif bagi kesehatan kita secara keseluruhan. \r\n\r\n \r\n\r\nBerapa Lama Waktu Ideal Tidur?\r\n\r\nMenurut National Sleep Foundation, waktu tidur ideal untuk orang dewasa adalah antara 7-9 jam per malam. Jika kurang dari jam tersebut, mungkin tidak akan berdampak dalam jangka pendek. Namun, jika dilakukan berulang, akan berdampak di jangka panjang.\r\n\r\nPenting untuk diingat bahwa kebutuhan tidur setiap individu dapat bervariasi, tergantung pada faktor-faktor seperti usia, tingkat aktivitas fisik, kesehatan secara keseluruhan, dan faktor genetik. Waktu ideal tersebut bisa dijadikan landasan untuk memulai hidup sehat.\r\n\r\n \r\n\r\nPola Tidur yang Sehat\r\n\r\nSelain durasi tidur yang cukup, penting juga untuk menjaga pola tidur yang sehat. Kita juga bisa menciptakan lingkungan tidur yang nyaman dan tenang setiap malamnya. \r\n\r\nKamu harus bisa menghindari kebiasaan yang dapat mengganggu tidur, seperti mengkonsumsi kafein atau alkohol sebelum tidur, serta menggunakan gadget elektronik di tempat tidur.\r\n\r\n \r\n\r\nPentingnya Waktu Tidur yang Cukup\r\n\r\nTidur yang cukup memiliki banyak manfaat bagi kesehatan kita. Ini tidak hanya membantu tubuh untuk pulih dan memperbaiki diri setelah seharian aktivitas, tetapi juga berdampak positif pada kinerja otak, mood, dan daya tahan tubuh terhadap penyakit. \r\n\r\nSelain itu, tidur yang cukup juga dapat mengurangi risiko terjadinya berbagai masalah kesehatan kronis, seperti obesitas, diabetes, penyakit jantung, dan depresi.\r\n\r\n \r\n\r\nTips untuk Memperbaiki Kualitas Tidur\r\n\r\nJika kamu mengalami kesulitan tidur atau ingin meningkatkan kualitas tidur kamu, ada beberapa tips yang bisa kamu coba:\r\n\r\nTetapkan jadwal tidur yang konsisten, termasuk pada akhir pekan.\r\nBuat lingkungan tidur yang nyaman dengan suhu yang sejuk, pencahayaan yang redup, dan tempat tidur yang nyaman.\r\nHindari makan makanan berat atau minuman berkafein beberapa jam sebelum tidur.\r\nLatihan relaksasi seperti meditasi atau pernapasan dalam untuk membantu menenangkan pikiran sebelum tidur.\r\nBatasi penggunaan gadget elektronik di tempat tidur, dan hindari menonton televisi atau menggunakan komputer sebelum tidur.\r\n ', '2025-12-06 17:25:01', 0, 'Screenshot_2025-08-10_010822.png', 'published', 'alex', 'bahajsbansbabnsab', '2025-12-07 01:25:01', '2025-12-07 03:39:25');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `artikel`
--
ALTER TABLE `artikel`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `artikel`
--
ALTER TABLE `artikel`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
