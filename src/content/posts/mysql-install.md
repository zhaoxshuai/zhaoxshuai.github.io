---
title: "安装 MySQL"
date: 2020-04-27
category: "服务器"
slug: "mysql-install"
oldPath: "/2020/04/27/服务器/MySQL/0.安装mysql/"
---

1、下载

```
cd /tmp
wget http://repo.mysql.com/mysql-community-release-el7-5.noarch.rpm  
rpm -ivh mysql-community-release-el7-5.noarch.rpm 
```

 2、通过yum进行安装

`yum install mysql mysql-server mysql-devel -y`

3、启动

`systemctl start mysql.service`

4、验证

安装后会自动启动，启动后会占用3306端口。 使用如下命令查看3306端口是否启动，如果启动了则表示mysql处于运行状态。

`netstat -anp|grep 3306`
