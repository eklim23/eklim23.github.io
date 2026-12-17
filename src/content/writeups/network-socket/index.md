---
title: "소켓"
description:
platform: Study Notes
category: misc
topic: network
level:
date: 2026-09-27
tags: ["소켓", "Winsock", "C"]
link:
series: network
stage: seedling
draft: false
---

### 소켓(Socket)

- 소켓은각각의 프로세스(프로그램)는 소켓을 통해 데이터를 송신하고, 또 소켓을 통해 데이터를 수신한다.
- 소켓은 크게 프로토콜, IP주소, 포트로 정의된다.

### 프로토콜

- 네트워크 통신에서 미리 정해놓은 규약

### IP 주소

### PORT

- 원속 초기화 → 소켓 생성 → 데이터 통신 → 소켓 해제 → 원속 종료

[\[7주 차\] - TCP 서버 - 클라이언트의 동작, 여러 가지 함수](https://twojun-space.tistory.com/57)

```c
#include <stdio.h>
#include <winsock2.h>

#pragma comment(lib, "ws2_32.lib") // 라이브러리 링크

#define PORT 9000
#define BUF_SIZE 1024

int main() {
    WSADATA wsaData; // 네트워크 통신을 시작할때 필요한 정보를 담는 구조체
    SOCKET listenSocket, clientSocket;
    struct sockaddr_in serverAddr, clientAddr;
    int clientAddrLen = sizeof(clientAddr);
    char message[BUF_SIZE];
    int strLen;

    // 1. 윈속 초기화
    if (WSAStartup(MAKEWORD(2, 2), &wsaData) != 0) { -> wsadata를 구조체에 전달하는 것
        printf("error")
        return 1;
    }

    // 2. 리슨 소켓 생성 (IPv4, TCP)
    listenSocket = socket(PF_INET, SOCK_STREAM, 0);

    // 3. 서버 주소 설정
    memset(&serverAddr, 0, sizeof(serverAddr));
    serverAddr.sin_family = AF_INET;
    serverAddr.sin_addr.s_addr = htonl(INADDR_ANY); // 내 PC의 IP 자동 할당
    serverAddr.sin_port = htons(PORT);             // 포트 번호

    // 4. 주소 바인딩
    if (bind(listenSocket, (struct sockaddr*)&serverAddr, sizeof(serverAddr)) == SOCKET_ERROR) {
        printf("bind() error!\n");
        return 1;
    }

    // 5. 접속 대기 상태 (동시 대기 5명까지)
    if (listen(listenSocket, 5) == SOCKET_ERROR) {
        printf("listen() error!\n");
        return 1;
    }

    printf("서버가 시작되었습니다. 클라이언트를 기다립니다...\n");

    // 6. 클라이언트 접속 수락
    clientSocket = accept(listenSocket, (struct sockaddr*)&clientAddr, &clientAddrLen);
    if (clientSocket == INVALID_SOCKET) {
        printf("accept() error!\n");
    } else {
        printf("클라이언트가 연결되었습니다!\n");

        // 7. 메시지 수신 및 에코(다시 보내기)
        while ((strLen = recv(clientSocket, message, BUF_SIZE, 0)) != 0) {
            if (strLen == SOCKET_ERROR) break;
            
            message[strLen] = '\0';
            printf("받은 메시지: %s\n", message);
            
            // 그대로 다시 보내기
            send(clientSocket, message, strLen, 0);
        }
        closesocket(clientSocket);
    }

    // 8. 종료
    closesocket(listenSocket);
    WSACleanup();
    return 0;
}
```

```c
#include <winsock2.h>
#include <stdio.h>
#pragma comment(lib, "ws2_32.lib") // Winsock 라이브러리 링크

int main() {
    WSADATA wsaData;
    SOCKET clientSocket;
    SOCKADDR_IN serverAddr;
    char buffer[1024] = {0};
    int bytesReceived;

    // 1. Winsock 초기화
    WSAStartup(MAKEWORD(2, 2), &wsaData);

    // 2. 소켓 생성
    clientSocket = socket(AF_INET, SOCK_STREAM, 0);

    // 3. 서버 주소 설정 (예: 127.0.0.1:12345)
    serverAddr.sin_family = AF_INET;
    serverAddr.sin_addr.s_addr = inet_addr("127.0.0.1");
    serverAddr.sin_port = htons(12345);

    // 4. 서버 접속
    connect(clientSocket, (SOCKADDR*)&serverAddr, sizeof(serverAddr));

    // 5. 데이터 송수신 (예: 메시지 보내기)
    send(clientSocket, "Hello from client!", 18, 0);
    bytesReceived = recv(clientSocket, buffer, 1024, 0);
    printf("Server: %s\n", buffer);

    // 6. 소켓 닫기 및 정리
    closesocket(clientSocket);
    WSACleanup();

    return 0;
}
```

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {
    char ip[16];
    struct Node* next;
} Node;

// 리스트 맨 앞에 새 IP 추가
void addBan(Node** head, char* newIp) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    strcpy(newNode->ip, newIp);
    newNode->next = *head; // 새 노드가 기존의 머리를 가리키게 함
    *head = newNode;       // 이제 새 노드가 머리가 됨
}

// IP가 리스트에 있는지 확인
int isBanned(Node* head, char* targetIp) {
    Node* curr = head;
    while (curr != NULL) {
        if (strcmp(curr->ip, targetIp) == 0) return 1; // 차단됨
        curr = curr->next;
    }
    return 0; // 차단 안 됨
}
```

---

## 1. 원속 초기화

### WSADATA

- 네트워크 통신(소켓 프로그래밍)을 시작할 때 필요한 정보를 담는 구조체
- 소켓 통신을 할려면 Winsock 라이브러리를 초기화 해야함.
- `WSAStartup`이라는 함수를 호출하게 됨 → 실행하면서 현재 시스템의 네트워크 서비스 사양을 구조체에 채워넣음
- 주요 내용
  - **wVersion**: 호출자가 사용하려는 Winsock 버전.
  - **wHighVersion**: 시스템이 지원하는 최신 Winsock 버전.
  - **szDescription**: Winsock 구현에 대한 설명 문자열.
  - **szSystemStatus**: 현재 상태 정보.
  - **iMaxSockets**: (과거 버전용) 열 수 있는 최대 소켓 수.
  - **iMaxUdpDg**: (과거 버전용) UDP 데이터그램의 최대 크기.

### 소켓 구조체

- sockaddr\_in
  - IPv4 의 IP 주소체계 정보, IP 정보, PORT 정보를 담을 수 있는 구조체
  - 소켓을 IP 주소체계로 초기화할 때 필요한 정보들을 담고 있음

  ---

  #### 구조

  ```c
  struct sockaddr_in
  {
      sa_family_t        sin_family;
      uint16_t           sin_port;
      struct sin_addr    sin_addr;
      char               sin_zero[8];
  };
  ```

  ```c
  struct sin_addr
  {
      in_addr_t    s_addr;
  };
  ```

- struct sin\_addr은 하나의 멤버만 담고 있음.

---

### 용도

- sin\_family
  - 주소체계
  - ipv4 사용
- sin\_port
  - 포트번호
  - unit16\_t 로 정의되어 있어서 2 의 16 제곱인 65,536 까지 표현이 가능
  - 포트번호를 저장할 때에는 호스트 바이트 순서가 아닌 네트워크 바이트 순서로 저장해야 함.
- sin\_addr
  - struct sin\_addr 라는 별도의 구조체를 활용하고 IP 주소를 담고 있음.
  - 해당 구조체에는 단 한개의 멤버 s\_addr 가 32비트로 선언되어 있어서 sin\_addr 자체를 32비트 정수자료형으로 봐도 괜찮음.
  - IP 주소를 저장할 때에는 호스트 바이트 순서가 아닌 네트워크 바이트 순서로 저장해야 함.
- sin\_zero
  - sockaddr 구조체와 같이 사용할 수 있도록 sockaddr\_in 의 구조체의 빈 자리들을 0으로 채워주는 역할을 함.
  - 다른 멤버들과 달리 정보를 별도로 저장하지는 않지만 sockaddr 구조체의 길이인 14바이트를 맞추기 위해서 8개의 바이트가 0으로 채워져 있음.

---

### WSAStrartup

- 소켓 함수를 호출하기 전 반드시 원속 초기화 함수인 wsastartup()를 호출해야 함
- 원속 버전을 요청함으로써 원속 라이브러리(ws2\_32.dll)을 초기화
- 해당 함수는 오류 코드를 직접 return 할수록 설계되어 있다

### 구조

- int WSAStartUp(WORD wVersionRequested, LPWSADATA IpWSAData);
  - WORD wVersionRequested
    - 원속 버전을 의미. MAKEWORD(2,2) ← 버전 이름 : 2.2
    - 2.2 버전을 wsadata 구조체에 전달하것

---

### Socket()

[https://learn.microsoft.com/ko-kr/windows/win32/api/winsock2/nf-winsock2-socket](https://learn.microsoft.com/ko-kr/windows/win32/api/winsock2/nf-winsock2-socket)

- socket(PF\_INET, SOCK\_STREAM, 0);
  - PF\_INET : IPV4 인터넷 프로토콜
    - AF\_INET을 사용해도 됨
  - SOCK\_STREAM
    - OOB 데이터 전송 메커니즘을 사용하여 시퀀스된 신뢰할 수 있는 양방향 연결 기반 바이트 스트림을 제공하는 소켓 형식
    - TCP  사용
  - 0
    - 0으로 지정할시 앞서 지정한 주소 체계와 소켓 타입에 가장 적합한 프로토콜을 알아서 설정하란 의
    - MSDN 문서에 따르면, 0 대신 6을 넣어서 사용해도 무방함
    - 또한, IPPROTO\_TCP를 사용해도 됨

### MEMSET

- 메모리의 내용을 원하는 크기만큼 특정 값으로 세팅할 수 있는 함수

```c
void* memset(void* ptr, int value, size_t num);
```

- 첫번쨰 인자 : 메모리의 시작 주소
- 두번쨰 인자 : 메모리에 세팅하고자 하는 값
- 세번쨰 인자 : 메모리의 전체 길이
- 반환값
  - 성공 : 첫번쨰 인자로 들어간 ptr 반환
  - 실패 : NULL

→ 여기에서는 serveraddr을 초기화하기 위해서 memset을 사용한것으로 간주됨.

### 서버 주소 설정

- serverAddr.sin\_family = AF\_INET : ipv4 주소 체계 설정
- serverAddr.sin\_addr.s\_addr = htonl(INADDR\_ANY) : 내 PC의 IP 자동 할당
  - INADDR\_ANY : "내 PC에 할당된 모든 IP 주소로부터 오는 패킷을 다 받겠다"는 의미
    - 특정 IP를 지정하지 않아도 되므로 서버 프로그램에서 매우 편리
  - htonl(Host to Network Long)
    - 컴퓨터가 숫자를 저장하는 방식(Little-Endian)과 네트워크가 숫자를 보내는 방식(Big-Endian)이 다를 수 있어, 이를 **네트워크 표준 방식**으로 변환해 주는 함수
- serverAddr.sin\_port = htons(PORT) : 포트 번호 설정
  - port : 앞서 define으로 정의

### 바인딩

- 서버가 클라이언트 연결을 허용하려면 시스템 내의 네트워크 주소에 바인딩되어야 한다.
- socket 함수로 특정 도메인과 타입, 프로토콜에 맞는 소켓을 생성하고 나면, **bind 함수로 소켓에 IP와 포트를 할당한다.**
- (struct sockaddr\*)&serverAddr
  - &serveraddr의 주소가 sockaddr\_in의 첫번째 주소이므로 sockaddr\_in의 주소를 가져오는 것이  sockaddr\_in의 구조체 주소의 전체 덩어리를 가져온다.
- (struct sockaddr\*)&serverAddr
  - serverAddr의 주소를 가져온다. → serverAddr의 주소를 가져오는 것이 곧 sockaddr\_in의 전체 주소를 가져오는 것이나 다름이 없다.
  - bind 함수는 sockaddr 형식의 데이터 타입만 받기 때문에 앞서 말한 우리가 가져온 sockaddr\_in의 타입은 sockaddr\_in과 sockaddr은 데이터 타입이 다르기 때문에 이를 통일해줘야한다.
  - 따라서 c언어의 형변환을 통하여 (struct sockaddr\*)을 통해 sockaddr\_in의 형식을 sockaddr 형식으로 바꾼다.

### listen()

### recv()

- **연결 지향(TCP) 또는 연결 없는(UDP) 소켓에서 데이터를 수신하는 데 사용되는 핵심 네트워크 프로그래밍 함수**

### ban 기능 추가

- ban할 수 있는 기능을 만들어보고자 한다.
- 하지만 c언어에는 크기가 정해져 있는 배열은 존재하나, python의 list나 c++의 vector처럼 가변적으로 변하는 배열이 없기 때문에 이를 연결 리스트를 이용하여 구현하고자 한다. (라이브러리가 아닌, 직접 만들 것)
