import SwiftUI

struct StepsTabView: View {
    @Binding var project: Project
    @State private var history: [[Step]] = []
    @State private var newStepText = ""

    var body: some View {
        List {
            ForEach(Array(project.steps.enumerated()), id: \.element.id) { index, _ in
                HStack(alignment: .top, spacing: 12) {
                    Text("\(index + 1)")
                        .font(.subheadline.bold())
                        .foregroundStyle(.white)
                        .frame(width: 28, height: 28)
                        .background(Color.blue)
                        .clipShape(Circle())
                        .padding(.top, 2)

                    TextField("Describe this step", text: $project.steps[index].description, axis: .vertical)
                        .lineLimit(2...)
                }
                .padding(.vertical, 2)
            }
            .onMove { from, to in
                withHistory { project.steps.move(fromOffsets: from, toOffset: to) }
            }
            .onDelete { offsets in
                withHistory { project.steps.remove(atOffsets: offsets) }
            }

            addStepRow
        }
        .toolbar {
            ToolbarItemGroup(placement: .topBarTrailing) {
                Button {
                    undo()
                } label: {
                    Image(systemName: "arrow.uturn.backward")
                }
                .disabled(history.isEmpty)

                EditButton()
            }
        }
    }

    private var addStepRow: some View {
        HStack {
            TextField("Add a step...", text: $newStepText, axis: .vertical)
                .lineLimit(1...4)
                .submitLabel(.done)
                .onSubmit(addStep)

            Button(action: addStep) {
                Image(systemName: "plus.circle.fill")
                    .imageScale(.large)
                    .foregroundStyle(.blue)
            }
            .disabled(newStepText.trimmingCharacters(in: .whitespaces).isEmpty)
        }
    }

    private func withHistory(_ action: () -> Void) {
        history.append(project.steps)
        action()
    }

    private func addStep() {
        let text = newStepText.trimmingCharacters(in: .whitespaces)
        guard !text.isEmpty else { return }
        withHistory { project.steps.append(Step(description: text)) }
        newStepText = ""
    }

    private func undo() {
        guard let previous = history.popLast() else { return }
        project.steps = previous
    }
}
