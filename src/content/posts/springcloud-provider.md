---
title: "2.创建服务提供者并在 Eureka 进行注册"
date: 2020-04-15
category: "SpringCloud"
slug: "springcloud-provider"
oldPath: "/2020/04/15/SpringCloud/2.创建服务提供者并在Eureka进行注册/"
---

# 创建子工程data-server

配置pom.xml

```
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.test.springcloud</groupId>
    <artifactId>data-server</artifactId>
    <version>1.0</version>
    <name>data-server</name>

    <parent>
        <groupId>com.test.springcloud</groupId>
        <artifactId>springcloud</artifactId>
        <version>1.0</version>
    </parent>

    <dependencies>


    </dependencies>
</project>
```

配置启动类添加注解@EnableEurekaClient

```
@SpringBootApplication
@EnableEurekaClient
public class DataServerApplication {

    public static void main(String[] args) {
        SpringApplication.run(DataServerApplication.class, args);
    }

}
```

配置application.yml

```
# 端口号
server:
  port: 8763
spring:
  application:
    name: data-server
# 服务注册与发现相关配置
eureka:
  client:
    # 服务注册地址
    service-url:
      defaultZone: http://localhost:8761/eureka/

```

代码重点：

- defaultZone: http://localhost:8761/eureka/， 这里将该服务注册到localhost:8761

写一个TestController.java

```
@RestController
public class TestController {

    /*
    *  获取端口号
    * */
    @Value("${server.port}")
    private String port;

    /*
    *  定义一个简单接口
    * */
    @GetMapping("/hi/{name}")
    public String home(@PathVariable String name){
        return "hi" + name + ",I am from port :" + port;
    }
}
```

代码重点：

- 实现了一个简易的RESTful接口
- 添加@EnableEurekaClient

启动俩个启动类：

查看:http://localhost:8761/

图片：

查看：http://localhost:8763/hi/rude3knife

图片
