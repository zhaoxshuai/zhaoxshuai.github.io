---
title: "0.什么是 SpringCloud"
date: 2020-04-20
category: "SpringCloud"
slug: "springcloud-intro"
oldPath: "/2020/04/20/SpringCloud/0.什么是springcloud/"
---

首先看一张图：

![640](/blogimg/640.jpeg)



什么是Spring Cloud：

Spring Cloud就是微服务系统架构的一站式解决方案，在平时我们构建微服务的过程中需要做如服务发现注册、配置中心、消息总线、负载均衡、断路器、数据监控等操作，而Spring Cloud为我们提供了一套简单的编程模型，使我们能在Spring Boot的基础上轻松地实现微服务项目的构建。

Spring Cloud的版本：

Spring Cloud的版本号是以英文单词，同时根据字母表的顺序对应版本时间顺序。

Spring Cloud的服务发现框架——Eureka

Eureka就是一个服务发现框架。

服务发现：其实就是一个“房产中介”，整个过程中有三个角色：服务提供者（出租房子的）、服务消费者（租客）、服务中介（房屋中介）。

服务提供者：就是一些自己能够执行的一些服务给外界。

服务消费者：就是需要使用一些服务的”用户“。

服务中介：其实就是服务提供者和服务消费者之间的”桥梁“，服务提供者可以把自己注册到服务中介那里，而服务消费者如需要消费一些服务（使用一些功能）就可以在服务中介中寻找注册在服务中介的服务提供者。

服务注册Register：

官方解释：当Eureka客户端向[Eureka] Server注册时，它提供自身的元数据，比如ip地址、端口，运行状况指示符URL，主页等。

结合中介理解：房东（提供者[Eureka] Client Provider）在中介（服务器[Eureka] Server）那里登记房屋的信息，比如面积，价格，地段等等（元数据metaDatea）。

服务续约Renew：

官方解释：Eureka客户会每隔30秒（默认情况下）发送一次心跳来续约。通过续约来告知[Eureka] Server该Eureka客户仍然存在，没有出现问题。正常情况下，如果[Eureka] Server在90秒没有收到Eureka客户的续约，它会将实例从其注册表中删除。

结合中介理解：房东（提供者[Eureka] Client provider）定期告诉中介（服务器[Eureka] Server）我的房子还租（续约），中介（服务器[Eureka] Server）收到之后继续保留房屋的信息。

**获取注册列表信息 Fetch Registries**：

官方解释：Eureka 客户端从服务器获取注册表信息，并将其缓存在本地。客户端会使用该信息查找其他服务，从而进行远程调用。该注册列表信息定期（每30秒钟）更新一次。每次返回注册列表信息可能与 Eureka 客户端的缓存信息不同, Eureka 客户端自动处理。如果由于某种原因导致注册列表信息不能及时匹配，Eureka 客户端则会重新获取整个注册表信息。Eureka 服务器缓存注册列表信息，整个注册表以及每个应用程序的信息进行了压缩，压缩内容和没有压缩的内容完全相同。Eureka 客户端和 Eureka 服务器可以使用JSON / XML格式进行通讯。在默认的情况下 Eureka 客户端使用压缩`JSON`格式来获取注册列表的信息。

结合中介理解：租客(消费者`[Eureka] Client Consumer`) 去中介 (服务器`[Eureka] Server`) 那里获取所有的房屋信息列表 (客户端列表`[Eureka] Client List`) ，而且租客为了获取最新的信息会定期向中介 (服务器`[Eureka] Server`) 那里获取并更新本地列表。

**服务下线 Cancel**：

官方解释：Eureka客户端在程序关闭时向Eureka服务器发送取消请求。发送请求后，该客户端实例信息将从服务器的实例注册表中删除。该下线请求不会自动完成，它需要调用以下内容：`DiscoveryManager.getInstance().shutdownComponent();`

结合中介理解：房东 (提供者`[Eureka] Client Provider`) 告诉中介  (服务器`[Eureka] Server`) 我的房子不租了，中介之后就将注册的房屋信息从列表中剔除。

**获取注册列表信息 Fetch Registries**：

官方解释：Eureka 客户端从服务器获取注册表信息，并将其缓存在本地。客户端会使用该信息查找其他服务，从而进行远程调用。该注册列表信息定期（每30秒钟）更新一次。每次返回注册列表信息可能与 Eureka 客户端的缓存信息不同, Eureka 客户端自动处理。如果由于某种原因导致注册列表信息不能及时匹配，Eureka 客户端则会重新获取整个注册表信息。Eureka 服务器缓存注册列表信息，整个注册表以及每个应用程序的信息进行了压缩，压缩内容和没有压缩的内容完全相同。Eureka 客户端和 Eureka 服务器可以使用JSON / XML格式进行通讯。在默认的情况下 Eureka 客户端使用压缩`JSON`格式来获取注册列表的信息。

结合中介理解：租客(消费者`[Eureka] Client Consumer`) 去中介 (服务器`[Eureka] Server`) 那里获取所有的房屋信息列表 (客户端列表`[Eureka] Client List`) ，而且租客为了获取最新的信息会定期向中介 (服务器`[Eureka] Server`) 那里获取并更新本地列表。

**服务下线 Cancel**：

官方解释：Eureka客户端在程序关闭时向Eureka服务器发送取消请求。发送请求后，该客户端实例信息将从服务器的实例注册表中删除。该下线请求不会自动完成，它需要调用以下内容：`DiscoveryManager.getInstance().shutdownComponent();`

结合中介理解：房东 (提供者`[Eureka] Client Provider`) 告诉中介  (服务器`[Eureka] Server`) 我的房子不租了，中介之后就将注册的房屋信息从列表中剔除。

下面就是`Netflix`官方给出的 Eureka 架构图，你会发现和我们前面画的中介图别无二致。

![640-2](/blogimg/640-2.jpeg)

当然，可以充当服务发现的组件有很多：`Zookeeper`，`Consul`， `Eureka` 等。
