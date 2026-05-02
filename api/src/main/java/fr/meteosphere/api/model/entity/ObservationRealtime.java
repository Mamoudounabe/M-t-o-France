package fr.meteosphere.api.model.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "observation_realtime")
@Getter
@Setter
@Builder
@ToString
@AllArgsConstructor
@NoArgsConstructor
public class ObservationRealtime {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_realtime")
    private Integer id;

    @Column(name = "observation_time")
    private Instant observationTime;

    @Column(name = "temp")
    private BigDecimal temp;

    @Column(name = "humidity")
    private Integer humidity;

    @Column(name = "wind_speed")
    private BigDecimal windSpeed;

    @Column(name = "wind_gust")
    private BigDecimal windGust;

    @Column(name = "wind_direction")
    private Integer windDirection;

    @Column(name = "pressure")
    private BigDecimal pressure;

    @Column(name = "precip_intensity")
    private BigDecimal precipIntensity;

    @Column(name = "created_at")
    private Instant createdAt;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "station_code", referencedColumnName = "station_code", nullable = false)
    @ToString.Exclude
    private Station station;
}