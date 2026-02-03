package com.dehati.ecom.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PaginatedResponse {
    private Object content;
    private int pageNo;
    private int pageSize;
    private long totalElements;
    private int totalPages;
    private boolean last;
}
