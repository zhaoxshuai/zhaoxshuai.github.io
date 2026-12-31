---
title: "FTP 1.安装 vsftpd"
date: 2020-04-25
category: "服务器"
slug: "ftp-install"
oldPath: "/2020/04/25/服务器/FTP/1.安装vsftpd/"
---

1、介绍vsftpd

vsftpd 全称是：very secure FTP daemon 非常安全的ftp后台程序，及ftp 服务端

2、安装命令

yum install vsftpd -y

执行之后，最后看到Complete! 就表示安装成功了

3、查看服务启动状态

启动：systemctl start vsftpd.service

查看启动状态：systemctl status vsftpd.service

![image-20200425085048037](/blogimg/image-20200425085048037.png)

关闭服务：systemctl stop vsftpd.service

检查端口：ftp服务启动的是21端口，使用如下命令应该观察到21端口正在处于监听状态，这也从侧面反应了ftp服务器启动成功了

 netstat -anp|grep 21

![image-20200425085250752](/blogimg/image-20200425085250752.png)
