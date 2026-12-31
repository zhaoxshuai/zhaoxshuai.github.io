---
title: "MySQL 创建密码并登陆"
date: 2020-04-27
category: "服务器"
slug: "mysql-password"
oldPath: "/2020/04/27/服务器/MySQL/1.创建密码并登陆/"
---

1、无密码

通过Yum安装的mysql的管理员账户是没有密码的，这里通过命令设置其密码为 **admin** 

`mysqladmin -u root password admin`

2、登陆验证

`mysql -uroot -padmin`

`show databases;`
