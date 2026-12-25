// Solo los campos que AvailabilityRules.cs lee de la entidad de NexusOdonto.
namespace Domain.Entities.Schedule;

public sealed class AvailabilityEntity
{
    public int StartDay { get; init; }
    public int EndDay { get; init; }
    public TimeOnly StartTime { get; init; }
    public TimeOnly LunchStartTime { get; init; }
    public TimeOnly LunchEndTime { get; init; }
    public TimeOnly EndTime { get; init; }
    public bool IsActive { get; init; } = true;
    public DateOnly? EffectiveFrom { get; init; }
    public DateOnly? EffectiveTo { get; init; }
}
