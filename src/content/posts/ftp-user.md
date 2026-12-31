---
title: "FTP 2.ftp用户"
date: 2020-04-25
category: "服务器"
slug: "ftp-user"
oldPath: "/2020/04/25/服务器/FTP/2.ftp用户/"
---

1、用户概念

要连接上vsftpd服务器需要为Linux创建专门的用户。

2、用户目录

在Linux中，不同用户是有不同目录访问权限的，所以首先创建一个目录，作为这个ftp用户所拥有的目录。

Mkdir -p /home/ftp/ftptest

3、创建用户

执行如下命令，创建用户ftptest,并且指定其目录为用户目录创建的/home/ftp/ftptest

useradd -d /home/ftp/ftptest -g ftp -s /sbin/nologin ftptest

-g ftp表示该用户属于ftp分组（ftp分组是内置的，本来就存在，不需要自己创建）

-s /sbin/nologin表示这个用户不能用来登录secureCRT这样的客户端。这种不能登陆的用户又叫做虚拟用户，创建回给警告，别管

4、设置目录权限

chown -R ftptest /home/ftp/ftptest

chmod -R 775 /home/ftp/ftptest

把目录/home/wwwroot/ftptest的拥有者设置为ftptest
使ftptest用户拥有这个目录的读写权限

5、设置密码

为ftptest用户设置密码：passwd ftptest

出来提示输入密码。
