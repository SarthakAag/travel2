package com.example.travel.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "push_subscriptions")
public class PushSubscription {

    @Id
    private String id;

    private String endpoint;
    private String p256dh;
    private String auth;

    public String getEndpoint() {
        return endpoint;
    }

    public String getP256dh() {
        return p256dh;
    }

    public String getAuth() {
        return auth;
    }

    public void setEndpoint(String endpoint) {
        this.endpoint = endpoint;
    }

    public void setP256dh(String p256dh) {
        this.p256dh = p256dh;
    }

    public void setAuth(String auth) {
        this.auth = auth;
    }
}
