import Foundation

struct Project: Identifiable, Codable {
    var id: UUID = UUID()
    var name: String
    var createdAt: Date = Date()
    var updatedAt: Date = Date()
    var notes: String = ""
    var images: [ProjectImage] = []
    var steps: [Step] = []
}

struct Step: Identifiable, Codable, Equatable {
    var id: UUID = UUID()
    var description: String
    var createdAt: Date = Date()
}

struct ProjectImage: Identifiable, Codable, Equatable {
    var id: UUID = UUID()
    var imageData: Data
    var caption: String = ""
    var addedAt: Date = Date()
}
