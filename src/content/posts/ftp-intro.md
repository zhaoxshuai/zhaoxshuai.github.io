---
title: "FTP 0.FTP介绍"
date: 2020-04-24
category: "服务器"
slug: "ftp-intro"
oldPath: "/2020/04/24/服务器/FTP/0.FTP介绍/"
---

1、ftp做什么用

Linux上安装ftp服务器。ftp的全称是File Transfer Protocol：文件传输协议。

实质ftp就是我们将本地的文件传输到服务器上，或者从服务器上下载文件用的。

2、安装服务器相关内容

Linux上的ftp服务器有各种型号，我们会使用vsftpd，全称是：very secure FTP daemon 非常安全的ftp后台程序。。。

为了使得这个服务器可以使用还要做许多配合工作，比如创建用户，配置端口，开放端口等等。
