---
title: "FTP 3.配置用户"
date: 2020-04-25
category: "服务器"
slug: "ftp-user-config"
oldPath: "/2020/04/25/服务器/FTP/3.配置用户/"
---

1、配置用户

上面创建用户，接下来给vsftpd服务器中配置该用户

2、去掉匿名登录

默认情况下vsftpd服务器是允许匿名登录的，不安全。要关掉

首先通过vi命令打开ftp服务器配置文件：

`vi /etc/vsftpd/vsftpd.conf`

然后把本来的

`anonymous_enable=YES`
修改为

`anonymous_enable=NO`修改完成之后，保存退出

![image-20200425092359061](/blogimg/image-20200425092359061.png)

3、限制用户访问

为了不让刚才创建的用户，登录后随意切换到任意目录去，做限制，只允许访问`/home/ftp/ftptest`目录以及子目录。

配置方法：

首先通过vi命令打开ftp服务器配置文件：

`vi /etc/vsftpd/vsftpd.conf`

找到

```
#chroot_list_enable=YES

# (default follows)

#chroot_list_file=/etc/vsftpd.chroot_list
```

修改为：

```
chroot_list_enable=YES

# (default follows)

chroot_list_file=/etc/vsftpd/chroot_list
```

chroot_list_enable=YES： 表示对用户访问进行限制
chroot_list_file=/etc/vsftpd/chroot_list 表示对chroot_list里面指定的用户进行限制 下一个步骤用户清单就会对chroot_list 这个文件进行编辑

![image-20200425093532375](/blogimg/image-20200425093532375.png)

修改完成之后，保存退出。

4、用户清单

在chroot_list中添加ftptest用户

首先通过vi命令打开chroot_list文件(此文件本来是空的)：

 `vi /etc/vsftpd/chroot_list`

然后增加一行: ftptest

![/image-20200425093833565](/blogimg/image-20200425093833565.png)

修改完成之后，保存退出。

5、允许写权限

vsftpd服务器是这样的，一旦某个用户被限制访问了，那么默认情况下，该用户的写权限也被剥夺了。 这就导致ftp客户端连接上服务器之后无法上传文件。
这个时候，就需要打开此用户的写权限，请按照如下办法操作：
首先通过vi命令打开ftp服务器配置文件：

 `vi /etc/vsftpd/vsftpd.conf`
在最后面新加一行：

 `allow_writeable_chroot=YES`

![image-20200425095349642](/blogimg/image-20200425095349642.png)

 修改完成之后，保存退出。
