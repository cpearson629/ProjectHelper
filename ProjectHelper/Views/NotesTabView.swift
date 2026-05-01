import SwiftUI
import PhotosUI

struct NotesTabView: View {
    @Binding var project: Project
    @State private var selectedItems: [PhotosPickerItem] = []
    @State private var lightboxImage: ProjectImage? = nil

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                notesSection
                photosSection
            }
            .padding()
        }
    }

    private var notesSection: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("Notes")
                .font(.headline)
            TextEditor(text: $project.notes)
                .frame(minHeight: 180)
                .padding(8)
                .background(Color(.secondarySystemBackground))
                .clipShape(RoundedRectangle(cornerRadius: 12))
        }
    }

    private var photosSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text("Photos")
                    .font(.headline)
                Spacer()
                PhotosPicker(selection: $selectedItems, matching: .images) {
                    Label("Add", systemImage: "plus.circle")
                        .font(.subheadline)
                }
                .onChange(of: selectedItems) { _, newItems in
                    Task { @MainActor in
                        for item in newItems {
                            if let data = try? await item.loadTransferable(type: Data.self) {
                                project.images.append(ProjectImage(imageData: data))
                            }
                        }
                        selectedItems = []
                    }
                }
            }

            if project.images.isEmpty {
                HStack {
                    Spacer()
                    VStack(spacing: 8) {
                        Image(systemName: "photo.on.rectangle.angled")
                            .font(.largeTitle)
                            .foregroundStyle(.secondary)
                        Text("No photos yet")
                            .foregroundStyle(.secondary)
                            .font(.subheadline)
                    }
                    .padding(.vertical, 24)
                    Spacer()
                }
            } else {
                LazyVGrid(columns: [GridItem(.adaptive(minimum: 100), spacing: 8)], spacing: 8) {
                    ForEach(project.images.indices, id: \.self) { i in
                        photoTile(at: i)
                    }
                }
            }
        }
    }

    private func photoTile(at index: Int) -> some View {
        let image = project.images[index]
        return ZStack(alignment: .topTrailing) {
            if let uiImage = UIImage(data: image.imageData) {
                Image(uiImage: uiImage)
                    .resizable()
                    .scaledToFill()
                    .frame(width: 100, height: 100)
                    .clipShape(RoundedRectangle(cornerRadius: 10))
                    .contentShape(Rectangle())
                    .onTapGesture { lightboxImage = image }
            }
            Button {
                project.images.remove(at: index)
            } label: {
                Image(systemName: "xmark.circle.fill")
                    .symbolRenderingMode(.palette)
                    .foregroundStyle(Color.white, Color.black.opacity(0.6))
                    .padding(4)
            }
        }
        .sheet(item: $lightboxImage) { img in
            lightbox(for: img)
        }
    }

    private func lightbox(for image: ProjectImage) -> some View {
        NavigationStack {
            Group {
                if let uiImage = UIImage(data: image.imageData) {
                    Image(uiImage: uiImage)
                        .resizable()
                        .scaledToFit()
                } else {
                    ContentUnavailableView("Image unavailable", systemImage: "photo.slash")
                }
            }
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Done") { lightboxImage = nil }
                }
            }
        }
    }
}
